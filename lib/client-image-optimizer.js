/**
 * Client-Side Image Pre-Optimization Utility
 * 
 * Converts images to WebP and downscales oversized raw photos (e.g. 24MP+ phone/DSLR raws)
 * in the browser BEFORE transmitting over the network to the server or Cloudinary.
 */

export async function preOptimizeImageClient(file, options = {}) {
  const {
    maxWidth = 2560,
    maxHeight = 2560,
    quality = 0.82,
  } = options;

  // If not an image, return original file
  if (!file || !file.type.startsWith('image/')) {
    return { file, originalSize: file?.size || 0, optimizedSize: file?.size || 0, wasOptimized: false };
  }

  const originalSize = file.size;

  try {
    // Create image from file
    const bitmapOrImg = await createImageSource(file);
    let { width, height } = bitmapOrImg;

    // Calculate dimensions maintaining aspect ratio
    if (width > maxWidth || height > maxHeight) {
      const ratio = Math.min(maxWidth / width, maxHeight / height);
      width = Math.round(width * ratio);
      height = Math.round(height * ratio);
    }

    // Render to canvas
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    
    // High quality downscaling
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(bitmapOrImg, 0, 0, width, height);

    // Export as WebP blob
    const blob = await new Promise((resolve) => {
      canvas.toBlob(
        (b) => resolve(b),
        'image/webp',
        quality
      );
    });

    if (!blob) {
      // Fallback if browser canvas WebP export failed
      return { file, originalSize, optimizedSize: originalSize, wasOptimized: false };
    }

    // Generate new filename with .webp extension
    const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
    const optimizedFile = new File([blob], `${baseName}.webp`, {
      type: 'image/webp',
      lastModified: Date.now(),
    });

    const optimizedSize = optimizedFile.size;
    const reductionPercent = Math.round(((originalSize - optimizedSize) / originalSize) * 100);

    return {
      file: optimizedFile,
      originalSize,
      optimizedSize,
      reductionPercent: reductionPercent > 0 ? reductionPercent : 0,
      width,
      height,
      wasOptimized: true,
    };
  } catch (err) {
    console.warn('Client-side pre-optimization fallback:', err);
    return { file, originalSize, optimizedSize: originalSize, wasOptimized: false };
  }
}

async function createImageSource(file) {
  if (typeof createImageBitmap === 'function') {
    try {
      return await createImageBitmap(file);
    } catch (_) {
      // Fallback to Image element
    }
  }

  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (e) => {
      URL.revokeObjectURL(url);
      reject(e);
    };
    img.src = url;
  });
}
