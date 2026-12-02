import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import cloudinary from '../lib/cloudinary.js';
import { getDb } from '../lib/db/mongodb.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.join(__dirname, '..');

async function syncToCloudinary() {
  try {
    console.log("Connecting to MongoDB...");
    const db = await getDb();
    const listingsCol = db.collection('listings');
    const listings = await listingsCol.find({}).toArray();

    console.log(`Found ${listings.length} listings. Starting Cloudinary upload...`);

    for (const listing of listings) {
      console.log(`\nProcessing '${listing.title}' (${listing.slug})...`);
      
      let cloudinaryHero = listing.cloudinaryHero || null;
      const cloudinaryPhotos = listing.cloudinaryPhotos || [];

      // 1. Upload Hero if needed
      if (!cloudinaryHero && listing.hero) {
        const heroPath = path.join(projectRoot, listing.hero);
        if (fs.existsSync(heroPath)) {
          console.log(`  Uploading hero image: ${listing.hero}`);
          const heroUpload = await cloudinary.uploader.upload(heroPath, {
            folder: `bali-luxe/${listing.slug}`,
            public_id: 'hero',
            overwrite: true,
            resource_type: 'image'
          });
          cloudinaryHero = {
            publicId: heroUpload.public_id,
            url: heroUpload.secure_url,
            width: heroUpload.width,
            height: heroUpload.height,
            format: heroUpload.format
          };
          console.log(`  ✓ Hero uploaded -> ${heroUpload.public_id}`);
        } else {
          console.warn(`  ! Hero file not found at: ${heroPath}`);
        }
      } else if (cloudinaryHero) {
        console.log(`  Hero already present in Cloudinary (${cloudinaryHero.publicId})`);
      }

      // 2. Upload up to 3 gallery photos if not already uploaded
      if (listing.photos && listing.photos.length > 0 && cloudinaryPhotos.length === 0) {
        // take top 3 gallery photos for fast sync
        const photosToUpload = listing.photos.slice(0, 3);
        for (let i = 0; i < photosToUpload.length; i++) {
          const photoRelPath = photosToUpload[i];
          const photoAbsPath = path.join(projectRoot, photoRelPath);
          if (fs.existsSync(photoAbsPath)) {
            console.log(`  Uploading photo ${i + 1}/${photosToUpload.length}: ${photoRelPath}`);
            const photoUpload = await cloudinary.uploader.upload(photoAbsPath, {
              folder: `bali-luxe/${listing.slug}`,
              public_id: `photo-${i + 1}`,
              overwrite: true,
              resource_type: 'image'
            });
            cloudinaryPhotos.push({
              publicId: photoUpload.public_id,
              url: photoUpload.secure_url,
              width: photoUpload.width,
              height: photoUpload.height,
              format: photoUpload.format
            });
            console.log(`  ✓ Photo ${i + 1} uploaded -> ${photoUpload.public_id}`);
          }
        }
      }

      // Update document in MongoDB
      await listingsCol.updateOne(
        { slug: listing.slug },
        {
          $set: {
            cloudinaryHero,
            cloudinaryPhotos,
            updatedAt: new Date()
          }
        }
      );
      console.log(`  ✓ MongoDB updated for ${listing.slug}`);
    }

    console.log("\nAll listings successfully synchronized with Cloudinary & MongoDB!");
  } catch (error) {
    console.error("Sync failed:", error);
  } finally {
    process.exit(0);
  }
}

syncToCloudinary();
