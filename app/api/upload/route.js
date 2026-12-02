import { NextResponse } from 'next/server';
import cloudinary from '@/lib/cloudinary';
import { requireAdmin } from '@/lib/auth';
import sharp from 'sharp';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  try {
    const admin = requireAdmin(request.headers.get('cookie'));
    if (!admin) {
      return NextResponse.json({ success: false, error: 'Unauthorized. Staff session required.' }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get('file');
    const slug = formData.get('slug') || 'general';
    const tag = formData.get('tag') || 'gallery';

    if (!file) {
      return NextResponse.json({ success: false, error: 'No file provided' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const inputBuffer = Buffer.from(arrayBuffer);
    const originalSize = inputBuffer.length;

    // ── Pre-upload Optimization & WebP Conversion ──
    // The image is space-optimized, resized (max 2560px for 4K clarity without raw camera bloat),
    // and converted to WebP with stripping of extraneous EXIF/IPTC metadata BEFORE Cloudinary sees it.
    let optimizedBuffer = inputBuffer;
    let isWebpOptimized = false;

    try {
      optimizedBuffer = await sharp(inputBuffer)
        .rotate() // auto-orient based on EXIF before stripping
        .resize({
          width: 2560,
          height: 2560,
          fit: 'inside',
          withoutEnlargement: true,
        })
        .webp({
          quality: 82,
          effort: 4,
          smartSubsample: true,
        })
        .toBuffer();
      
      isWebpOptimized = true;
    } catch (sharpErr) {
      console.warn('Sharp pre-optimization fallback to original buffer:', sharpErr.message);
      optimizedBuffer = inputBuffer;
    }

    const optimizedSize = optimizedBuffer.length;
    const reductionPercent = originalSize > 0
      ? Math.max(0, Math.round(((originalSize - optimizedSize) / originalSize) * 100))
      : 0;

    // ── Upload Pre-Optimized WebP directly to Cloudinary ──
    // Cloudinary only receives and stores the already-compressed, WebP-converted buffer.
    const uploadResult = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: `bali-luxe/${slug}`,
          tags: ['bali-luxe', slug, tag, 'pre-optimized-webp'],
          resource_type: 'image',
          format: 'webp',
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      stream.end(optimizedBuffer);
    });

    return NextResponse.json({
      success: true,
      image: {
        publicId: uploadResult.public_id,
        url: uploadResult.secure_url,
        width: uploadResult.width,
        height: uploadResult.height,
        format: uploadResult.format,
        bytes: uploadResult.bytes,
        originalSize,
        optimizedSize,
        reductionPercent: `${reductionPercent}%`,
        preOptimized: isWebpOptimized,
      },
    });
  } catch (error) {
    console.error('Cloudinary pre-optimized upload error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
