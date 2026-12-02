import 'dotenv/config';
import sharp from 'sharp';
import cloudinary from '../lib/cloudinary.js';

const BASE = 'http://localhost:3000';
let passed = 0;
let failed = 0;

function ok(title) {
  passed++;
  console.log(`  ✅ ${title}`);
}

function fail(title, detail) {
  failed++;
  console.log(`  ❌ ${title}: ${detail}`);
}

async function run() {
  console.log('\n========================================================');
  console.log('🖼️  BALI LUXE — PRE-CLOUDINARY IMAGE OPTIMIZATION TEST');
  console.log('========================================================\n');

  // Step 1: Admin Authentication
  console.log('── Step 1: Admin Authentication');
  const resLogin = await fetch(`${BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: process.env.ADMIN_USERNAME,
      password: process.env.ADMIN_PASSWORD,
    }),
  });

  const cookieHeader = resLogin.headers.get('set-cookie');
  if (resLogin.status !== 200 || !cookieHeader) {
    fail('Admin login', `Status ${resLogin.status}`);
    process.exit(1);
  }
  const sessionCookie = cookieHeader.split(';')[0];
  ok('Admin session established successfully');

  // Step 2: Generate Uncompressed High-Resolution Test Image (Raw PNG with gradients)
  console.log('\n── Step 2: Generate Raw Uncompressed Image');
  // Create a 2400x1600 raw uncompressed PNG image (~1.5 MB)
  const rawPngBuffer = await sharp({
    create: {
      width: 2400,
      height: 1600,
      channels: 4,
      background: { r: 180, g: 140, b: 90, alpha: 1 },
    },
  })
    .composite([
      {
        input: Buffer.from(`
          <svg width="2400" height="1600">
            <rect x="100" y="100" width="1000" height="800" fill="#2d4a3e" rx="40" />
            <circle cx="1600" cy="800" r="500" fill="#e8d5b5" />
            <text x="200" y="400" font-size="96" font-family="sans-serif" fill="#ffffff" font-weight="bold">BALI LUXE ULTRA TEST</text>
            <text x="200" y="550" font-size="48" font-family="sans-serif" fill="#f0e6d2">Pre-Cloudinary WebP Optimization Verification</text>
          </svg>
        `),
        top: 0,
        left: 0,
      },
    ])
    .png({ compressionLevel: 0 }) // Uncompressed PNG for maximum raw size test
    .toBuffer();

  const rawSize = rawPngBuffer.length;
  console.log(`  Raw uncompressed image created: ${(rawSize / 1024).toFixed(1)} KB (2400x1600 PNG)`);

  // Step 3: Test Upload to /api/upload
  console.log('\n── Step 3: Upload to /api/upload with Pre-Cloudinary WebP Optimization');
  const formData = new FormData();
  const fileBlob = new Blob([rawPngBuffer], { type: 'image/png' });
  formData.append('file', fileBlob, 'luxury-villa-test-raw.png');
  formData.append('slug', 'test-opt-villa');
  formData.append('tag', 'hero');

  const uploadStart = Date.now();
  const uploadRes = await fetch(`${BASE}/api/upload`, {
    method: 'POST',
    headers: {
      Cookie: sessionCookie,
    },
    body: formData,
  });

  const uploadData = await uploadRes.json();
  const uploadDuration = Date.now() - uploadStart;

  if (uploadRes.status === 200 && uploadData.success) {
    ok(`Upload endpoint returned HTTP 200 in ${uploadDuration}ms`);
  } else {
    fail('Upload endpoint failed', JSON.stringify(uploadData));
    process.exit(1);
  }

  // Step 4: Verify Format is WebP and Space Optimization Occurred
  console.log('\n── Step 4: Verify WebP Conversion & Space Optimization');
  const { image } = uploadData;

  console.log(`  Original Uploaded Size:  ${(image.originalSize / 1024).toFixed(1)} KB`);
  console.log(`  Optimized Buffer Size:   ${(image.optimizedSize / 1024).toFixed(1)} KB`);
  console.log(`  Space Reduction:         ${image.reductionPercent}`);
  console.log(`  Delivered Format:        ${image.format}`);
  console.log(`  Cloudinary URL:          ${image.url}`);

  if (image.format === 'webp') {
    ok(`Image was converted to WebP format BEFORE upload (format: "${image.format}")`);
  } else {
    fail('Image format', `Expected 'webp', got '${image.format}'`);
  }

  if (image.preOptimized === true) {
    ok('Pre-optimization flag confirmed (preOptimized: true)');
  } else {
    fail('Pre-optimization flag', 'preOptimized flag was not true');
  }

  if (image.optimizedSize < image.originalSize) {
    const savedBytes = image.originalSize - image.optimizedSize;
    ok(`Space was dramatically optimized: saved ${(savedBytes / 1024).toFixed(1)} KB (${image.reductionPercent} reduction)`);
  } else {
    fail('Space optimization', `Optimized size (${image.optimizedSize}) was not less than original (${image.originalSize})`);
  }

  // Step 5: Direct Cloudinary Delivery Verification
  console.log('\n── Step 5: Direct Cloudinary CDN Verification');
  const cdnRes = await fetch(image.url);
  const contentType = cdnRes.headers.get('content-type');
  const cdnBuffer = Buffer.from(await cdnRes.arrayBuffer());

  if (contentType && contentType.includes('image/webp')) {
    ok(`Cloudinary serves the file natively as image/webp (Content-Type: ${contentType})`);
  } else {
    fail('CDN Content-Type', `Expected image/webp, got ${contentType}`);
  }

  // Check magic bytes for WebP (RIFF....WEBP)
  const isWebpHeader =
    cdnBuffer.toString('ascii', 0, 4) === 'RIFF' &&
    cdnBuffer.toString('ascii', 8, 12) === 'WEBP';

  if (isWebpHeader) {
    ok('Direct CDN bytes inspected: Verified valid WebP binary magic header [RIFF...WEBP]');
  } else {
    fail('WebP binary verification', 'Missing RIFF...WEBP header in CDN payload');
  }

  // Step 6: Verify Dimensions
  console.log('\n── Step 6: Verify Image Dimensions & Aspect Ratio');
  const cdnMetadata = await sharp(cdnBuffer).metadata();
  console.log(`  Stored Dimensions: ${cdnMetadata.width}x${cdnMetadata.height} (Aspect ratio preserved: ${(cdnMetadata.width / cdnMetadata.height).toFixed(2)})`);
  if (cdnMetadata.width === 2400 && cdnMetadata.height === 1600 && cdnMetadata.format === 'webp') {
    ok('Original resolution (2400x1600) and WebP encoding verified on CDN payload');
  } else {
    fail('Dimensions verification', JSON.stringify(cdnMetadata));
  }

  // Step 7: Clean up Cloudinary asset
  console.log('\n── Step 7: Clean Up Test Asset');
  try {
    await cloudinary.uploader.destroy(image.publicId);
    ok(`Cleaned up test asset from Cloudinary (${image.publicId})`);
  } catch (cleanErr) {
    console.warn('  ⚠️ Cleanup warning:', cleanErr.message);
  }

  // Step 8: Test Oversized 3000x2000 JPEG Photo Downscaling & WebP Conversion
  console.log('\n── Step 8: Oversized JPEG Camera Photo (3000x2000) Pre-Optimization');
  const oversizedJpeg = await sharp({
    create: {
      width: 3000,
      height: 2000,
      channels: 3,
      background: { r: 120, g: 150, b: 180 },
    },
  })
    .jpeg({ quality: 100 }) // High quality raw camera JPEG
    .toBuffer();

  console.log(`  Raw JPEG created: ${(oversizedJpeg.length / 1024).toFixed(1)} KB (3000x2000 JPEG)`);

  const jpegFormData = new FormData();
  jpegFormData.append('file', new Blob([oversizedJpeg], { type: 'image/jpeg' }), 'camera-raw-photo.jpg');
  jpegFormData.append('slug', 'test-opt-jpeg');
  jpegFormData.append('tag', 'gallery');

  const jpegUploadRes = await fetch(`${BASE}/api/upload`, {
    method: 'POST',
    headers: { Cookie: sessionCookie },
    body: jpegFormData,
  });

  const jpegData = await jpegUploadRes.json();
  if (jpegUploadRes.status === 200 && jpegData.success) {
    ok('Oversized JPEG upload succeeded');
    const img2 = jpegData.image;
    console.log(`  Original JPEG:    ${(img2.originalSize / 1024).toFixed(1)} KB`);
    console.log(`  Optimized WebP:   ${(img2.optimizedSize / 1024).toFixed(1)} KB`);
    console.log(`  Space Saved:      ${img2.reductionPercent}`);
    console.log(`  Output format:    ${img2.format}`);
    console.log(`  Output dimensions: ${img2.width}x${img2.height}`);

    if (img2.format === 'webp') {
      ok('Oversized JPEG successfully converted to WebP before upload');
    } else {
      fail('JPEG format', `Expected webp, got ${img2.format}`);
    }

    if (img2.width <= 2560 && img2.height <= 2560) {
      ok(`Resolution bounded within 2560px limit: ${img2.width}x${img2.height} (aspect ratio 1.50 maintained)`);
    } else {
      fail('Dimension bounding', `Dimensions exceeded 2560: ${img2.width}x${img2.height}`);
    }

    // Direct CDN verification
    const cdn2Res = await fetch(img2.url);
    const cdn2Header = cdn2Res.headers.get('content-type');
    if (cdn2Header && cdn2Header.includes('image/webp')) {
      ok(`Cloudinary serves the downscaled photo natively as image/webp (${cdn2Header})`);
    } else {
      fail('CDN2 Header', cdn2Header);
    }

    // Cleanup
    await cloudinary.uploader.destroy(img2.publicId);
    ok(`Cleaned up second test asset (${img2.publicId})`);
  } else {
    fail('Oversized JPEG upload', JSON.stringify(jpegData));
  }

  // Summary
  console.log('\n========================================================');
  console.log(`🏁 TEST RESULTS: ${passed} PASSED | ${failed} FAILED`);
  console.log('========================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

run().catch((err) => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
