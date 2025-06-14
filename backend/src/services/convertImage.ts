import sharp from 'sharp';

// Converts an image buffer to the specified format (e.g., 'jpeg', 'png', 'webp')
export async function convertImageBackend(fileBuffer: Buffer, format: 'jpeg' | 'png' | 'webp') {
  try {
    const convertedBuffer = await sharp(fileBuffer)
      .toFormat(format)
      .toBuffer();
    return convertedBuffer;
  } catch(error){
    throw new Error('Image conversion failed: ' +(error as Error).message);
  }
}

