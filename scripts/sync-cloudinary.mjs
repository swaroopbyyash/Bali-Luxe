import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import cloudinary from '../lib/cloudinary.js';
import { getDb } from '../lib/db/mongodb.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.join(__dirname, '..');

const FORCE_REUPLOAD = process.argv.includes('--force');

/**
 * Visually-lossless Sharp pre-optimization before uploading to Cloudinary.
 * - Auto-orients from EXIF before stripping metadata
 * - Caps dimensions at 2560px (4K/retina crispness without raw camera bloat)
 * - Encodes WebP at quality 86 (alphaQuality 100) for high visual fidelity
 */
async function optimizeImageBuffer(filePath) {
  const inputBuffer = await fs.promises.readFile(filePath);
  const originalSize = inputBuffer.length;

  try {
    const metadata = await sharp(inputBuffer).metadata();
    const isIconOrLogo =
      filePath.includes('/icons/') ||
      filePath.includes('/values/') ||
      path.basename(filePath).startsWith('logo-') ||
      path.basename(filePath).startsWith('icon-');

    const optimizedBuffer = await sharp(inputBuffer)
      .rotate()
      .resize({
        width: 2560,
        height: 2560,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({
        quality: isIconOrLogo ? 92 : 86,
        alphaQuality: 100,
        effort: 5,
        smartSubsample: true,
      })
      .toBuffer();

    return {
      buffer: optimizedBuffer,
      originalSize,
      optimizedSize: optimizedBuffer.length,
      width: metadata.width,
      height: metadata.height,
    };
  } catch (err) {
    console.warn(`  ! Sharp optimization fallback for ${filePath}: ${err.message}`);
    return {
      buffer: inputBuffer,
      originalSize,
      optimizedSize: inputBuffer.length,
    };
  }
}

function uploadBufferToCloudinary(buffer, options) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(options, (error, result) => {
      if (error) reject(error);
      else resolve(result);
    });
    stream.end(buffer);
  });
}

async function optimizeAndUploadFile(absPath, { folder, publicId, tags = [] }) {
  const { buffer, originalSize, optimizedSize } = await optimizeImageBuffer(absPath);
  const result = await uploadBufferToCloudinary(buffer, {
    folder,
    public_id: publicId,
    overwrite: true,
    invalidate: true,
    resource_type: 'image',
    format: 'webp',
    tags: ['bali-luxe', 'optimized-webp', ...tags],
  });

  const savedPct =
    originalSize > 0 ? Math.round(((originalSize - result.bytes) / originalSize) * 100) : 0;

  return {
    meta: {
      publicId: result.public_id,
      url: result.secure_url,
      width: result.width,
      height: result.height,
      format: result.format,
      bytes: result.bytes,
      originalSize,
      optimizedSize,
    },
    savedPct,
  };
}

function walkFiles(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full));
    } else if (entry.isFile()) {
      out.push(full);
    }
  }
  return out;
}

async function syncListings(db) {
  const listingsCol = db.collection('listings');
  const listings = await listingsCol.find({}).toArray();
  console.log(`\nFound ${listings.length} listings in MongoDB. Syncing all hero + gallery media...\n`);

  const updatedBySlug = new Map();

  for (const listing of listings) {
    console.log(`Processing '${listing.title}' (${listing.slug})...`);

    let cloudinaryHero = listing.cloudinaryHero || null;
    const existingPhotos = Array.isArray(listing.cloudinaryPhotos) ? listing.cloudinaryPhotos : [];
    let cloudinaryPhotos = FORCE_REUPLOAD ? [] : [...existingPhotos];

    // 1. Hero image
    if (listing.hero && (FORCE_REUPLOAD || !cloudinaryHero?.publicId)) {
      const heroPath = path.join(projectRoot, listing.hero);
      if (fs.existsSync(heroPath)) {
        const { meta, savedPct } = await optimizeAndUploadFile(heroPath, {
          folder: `bali-luxe/${listing.slug}`,
          publicId: 'hero',
          tags: [listing.slug, 'hero'],
        });
        cloudinaryHero = meta;
        console.log(`  ✓ Hero -> ${meta.publicId} (${Math.round(meta.bytes / 1024)}KB, ${savedPct}% saved)`);
      } else {
        console.warn(`  ! Hero file not found: ${heroPath}`);
      }
    } else if (cloudinaryHero?.publicId) {
      console.log(`  • Hero already synced (${cloudinaryHero.publicId})`);
    }

    // 2. All gallery photos (no 3-photo cap)
    const localPhotos = Array.isArray(listing.photos) ? listing.photos : [];
    if (localPhotos.length > 0 && (FORCE_REUPLOAD || cloudinaryPhotos.length < localPhotos.length)) {
      cloudinaryPhotos = [];
      for (let i = 0; i < localPhotos.length; i++) {
        const rel = localPhotos[i];
        const abs = path.join(projectRoot, rel);
        if (fs.existsSync(abs)) {
          const { meta, savedPct } = await optimizeAndUploadFile(abs, {
            folder: `bali-luxe/${listing.slug}`,
            publicId: `photo-${i + 1}`,
            tags: [listing.slug, 'gallery'],
          });
          cloudinaryPhotos.push(meta);
          console.log(
            `  ✓ Photo ${i + 1}/${localPhotos.length} -> ${meta.publicId} (${Math.round(meta.bytes / 1024)}KB, ${savedPct}% saved)`
          );
        } else {
          console.warn(`  ! Photo file not found: ${abs}`);
        }
      }
    } else {
      console.log(`  • Gallery already synced (${cloudinaryPhotos.length} photos)`);
    }

    await listingsCol.updateOne(
      { slug: listing.slug },
      {
        $set: {
          cloudinaryHero,
          cloudinaryPhotos,
          updatedAt: new Date(),
        },
      }
    );

    updatedBySlug.set(listing.slug, { cloudinaryHero, cloudinaryPhotos });
    console.log(`  ✓ MongoDB updated for ${listing.slug}\n`);
  }

  // Keep content/listings.json enriched with Cloudinary metadata for matching slugs
  const fallbackPath = path.join(projectRoot, 'content', 'listings.json');
  if (fs.existsSync(fallbackPath)) {
    const raw = JSON.parse(await fs.promises.readFile(fallbackPath, 'utf8'));
    if (Array.isArray(raw.listings)) {
      raw.listings = raw.listings.map((item) => {
        const match = updatedBySlug.get(item.slug);
        if (!match) return item;
        return {
          ...item,
          cloudinaryHero: match.cloudinaryHero,
          cloudinaryPhotos: match.cloudinaryPhotos,
        };
      });
      await fs.promises.writeFile(fallbackPath, `${JSON.stringify(raw, null, 2)}\n`, 'utf8');
      console.log('✓ Updated content/listings.json with Cloudinary hero & gallery metadata.');
    }
  }
}

async function syncSiteMedia() {
  const publicImagesDir = path.join(projectRoot, 'public', 'images');
  const allPublicFiles = walkFiles(publicImagesDir).filter((f) => {
    const ext = path.extname(f).toLowerCase();
    return ['.jpg', '.jpeg', '.png', '.webp'].includes(ext);
  });

  // Extra referenced asset outside public/images
  const extraFiles = [
    {
      absPath: path.join(projectRoot, 'assets', 'media', 'images', '2025_12_a1-scaled.webp'),
      webPath: '/assets/media/images/2025_12_a1-scaled.webp',
      folder: 'bali-luxe/site/editorial',
      publicId: 'founder-portrait',
    },
  ].filter((item) => fs.existsSync(item.absPath));

  const siteMediaMapPath = path.join(projectRoot, 'lib', 'site-media.js');
  let existingMap = {};
  if (!FORCE_REUPLOAD && fs.existsSync(siteMediaMapPath)) {
    try {
      const mod = await import(`../lib/site-media.js?t=${Date.now()}`);
      existingMap = mod.SITE_MEDIA || {};
    } catch {
      existingMap = {};
    }
  }

  const nextMap = { ...existingMap };
  console.log(`\nSyncing ${allPublicFiles.length + extraFiles.length} site media assets to Cloudinary...\n`);

  for (const absPath of allPublicFiles) {
    const relFromImages = path.relative(publicImagesDir, absPath).split(path.sep).join('/');
    const webPath = `/images/${relFromImages}`;
    if (!FORCE_REUPLOAD && nextMap[webPath]?.publicId) {
      continue;
    }

    const parsed = path.posix.parse(relFromImages);
    const folder = parsed.dir ? `bali-luxe/site/${parsed.dir}` : 'bali-luxe/site';
    const { meta, savedPct } = await optimizeAndUploadFile(absPath, {
      folder,
      publicId: parsed.name,
      tags: ['site-media'],
    });
    nextMap[webPath] = {
      publicId: meta.publicId,
      url: meta.url,
      width: meta.width,
      height: meta.height,
    };
    console.log(`  ✓ ${webPath} -> ${meta.publicId} (${Math.round(meta.bytes / 1024)}KB, ${savedPct}% saved)`);
  }

  for (const item of extraFiles) {
    if (!FORCE_REUPLOAD && nextMap[item.webPath]?.publicId) continue;
    const { meta, savedPct } = await optimizeAndUploadFile(item.absPath, {
      folder: item.folder,
      publicId: item.publicId,
      tags: ['site-media', 'editorial'],
    });
    nextMap[item.webPath] = {
      publicId: meta.publicId,
      url: meta.url,
      width: meta.width,
      height: meta.height,
    };
    console.log(`  ✓ ${item.webPath} -> ${meta.publicId} (${Math.round(meta.bytes / 1024)}KB, ${savedPct}% saved)`);
  }

  // Sort keys deterministically
  const sorted = Object.fromEntries(Object.entries(nextMap).sort(([a], [b]) => a.localeCompare(b)));
  const fileContent = `// Auto-generated by scripts/sync-cloudinary.mjs — do not edit manually.\nexport const SITE_MEDIA = ${JSON.stringify(sorted, null, 2)};\n`;
  await fs.promises.writeFile(siteMediaMapPath, fileContent, 'utf8');
  console.log(`\n✓ Wrote ${Object.keys(sorted).length} entries to lib/site-media.js`);
}

async function main() {
  try {
    console.log(`Connecting to MongoDB (${FORCE_REUPLOAD ? 'FORCE re-optimize & upload' : 'incremental sync'})...`);
    const db = await getDb();
    await syncListings(db);
    await syncSiteMedia();
    console.log('\n✅ All listing & site media optimized and synchronized with Cloudinary!');
  } catch (error) {
    console.error('Sync failed:', error);
    process.exitCode = 1;
  } finally {
    process.exit();
  }
}

main();
