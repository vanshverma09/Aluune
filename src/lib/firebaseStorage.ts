import { storage } from './firebase';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';

/**
 * Upload a product image to Firebase Storage
 * @param file The image file to upload
 * @param productId The product ID (for organizing files)
 * @param imageIndex The index of the image (0 for main, 1-3 for thumbnails)
 * @returns The download URL of the uploaded image
 */
export async function uploadProductImage(
  file: File,
  productId: string,
  imageIndex: number = 0
): Promise<string> {
  try {
    // Create a unique filename
    const timestamp = Date.now();
    const fileName = `products/${productId}-img${imageIndex}-${timestamp}`;
    const storageRef = ref(storage, fileName);

    // Upload the file
    console.log(`Uploading image: ${fileName}`);
    const snapshot = await uploadBytes(storageRef, file);

    // Get the download URL
    const downloadUrl = await getDownloadURL(snapshot.ref);
    console.log(`✅ Image uploaded successfully: ${downloadUrl}`);

    return downloadUrl;
  } catch (error) {
    console.error('❌ Error uploading image:', error);
    throw new Error(`Failed to upload image: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Upload multiple images for a product
 * @param files Array of image files
 * @param productId The product ID
 * @returns Array of download URLs
 */
export async function uploadProductImages(
  files: File[],
  productId: string
): Promise<string[]> {
  try {
    const uploadPromises = files.map((file, index) =>
      uploadProductImage(file, productId, index)
    );
    const urls = await Promise.all(uploadPromises);
    console.log('✅ All images uploaded successfully');
    return urls;
  } catch (error) {
    console.error('❌ Error uploading images:', error);
    throw error;
  }
}

/**
 * Upload a customer review photo to Firebase Storage
 * @param file The image file to upload
 * @returns The download URL of the uploaded image
 */
export async function uploadReviewImage(file: File): Promise<string> {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);
  const fileName = `reviews/${timestamp}-${random}`;
  const storageRef = ref(storage, fileName);
  const snapshot = await uploadBytes(storageRef, file);
  return getDownloadURL(snapshot.ref);
}

/**
 * Delete an image from Firebase Storage
 * @param imageUrl The download URL or storage path of the image
 */
export async function deleteProductImage(imageUrl: string): Promise<void> {
  try {
    // Extract the path from the download URL if needed
    const storagePath = imageUrl.includes('firebasestorage')
      ? decodeURIComponent(
          imageUrl.split('/o/')[1].split('?')[0]
        )
      : imageUrl;

    const storageRef = ref(storage, storagePath);
    await deleteObject(storageRef);
    console.log('✅ Image deleted successfully');
  } catch (error) {
    console.error('❌ Error deleting image:', error);
    throw error;
  }
}

/**
 * Validate image file before upload
 * @param file The image file to validate
 * @returns true if valid, false otherwise
 */
export function validateImageFile(file: File): { valid: boolean; error?: string } {
  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
  const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

  if (!ALLOWED_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: `Invalid file type. Allowed types: ${ALLOWED_TYPES.join(', ')}`,
    };
  }

  if (file.size > MAX_FILE_SIZE) {
    return {
      valid: false,
      error: `File size too large. Max size: 5MB, Your file: ${(file.size / 1024 / 1024).toFixed(2)}MB`,
    };
  }

  return { valid: true };
}

/**
 * Compress (and optionally downscale) an image before upload so uploads are fast.
 * @param file The image file
 * @param quality JPEG quality 0-1
 * @param maxDimension Longest side in px; the image is scaled down to fit (0 = no resize)
 * @returns Compressed blob as File
 */
export async function compressImage(
  file: File,
  quality: number = 0.8,
  maxDimension: number = 1600
): Promise<File> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      const img = new Image();

      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        if (!ctx) {
          reject(new Error('Could not get canvas context'));
          return;
        }

        // Scale down so the longest side is at most maxDimension
        let { width, height } = img;
        if (maxDimension > 0 && Math.max(width, height) > maxDimension) {
          const scale = maxDimension / Math.max(width, height);
          width = Math.round(width * scale);
          height = Math.round(height * scale);
        }

        canvas.width = width;
        canvas.height = height;
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error('Could not compress image'));
              return;
            }
            const compressedFile = new File([blob], file.name, {
              type: 'image/jpeg',
              lastModified: Date.now(),
            });
            console.log(
              `✅ Image compressed: ${(file.size / 1024).toFixed(2)}KB → ${(compressedFile.size / 1024).toFixed(2)}KB`
            );
            resolve(compressedFile);
          },
          'image/jpeg',
          quality
        );
      };

      img.onerror = () => reject(new Error('Could not load image'));
      img.src = event.target?.result as string;
    };

    reader.onerror = () => reject(new Error('Could not read file'));
    reader.readAsDataURL(file);
  });
}

/**
 * Compress an image and return it as a base64 data URL string.
 *
 * Used for customer review photos: instead of uploading to Firebase Storage
 * (which requires Storage rules/CORS that block unauthenticated guest writes),
 * we embed the photo directly in the Firestore review document. The output is
 * kept small enough to stay well under Firestore's ~1MB per-document limit.
 *
 * @param file The image file
 * @param quality JPEG quality 0-1
 * @param maxDimension Longest side in px the image is scaled down to fit
 * @returns A `data:image/jpeg;base64,...` string
 */
export async function compressImageToDataUrl(
  file: File,
  quality: number = 0.7,
  maxDimension: number = 1000
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      const img = new Image();

      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        if (!ctx) {
          reject(new Error('Could not get canvas context'));
          return;
        }

        let { width, height } = img;
        if (maxDimension > 0 && Math.max(width, height) > maxDimension) {
          const scale = maxDimension / Math.max(width, height);
          width = Math.round(width * scale);
          height = Math.round(height * scale);
        }

        canvas.width = width;
        canvas.height = height;
        ctx.drawImage(img, 0, 0, width, height);

        let dataUrl = canvas.toDataURL('image/jpeg', quality);

        // Firestore documents max out around 1MB. A data URL is ~33% larger
        // than the raw bytes, so keep the encoded string under ~900KB by
        // stepping quality down if needed.
        let q = quality;
        while (dataUrl.length > 900_000 && q > 0.3) {
          q -= 0.1;
          dataUrl = canvas.toDataURL('image/jpeg', q);
        }

        resolve(dataUrl);
      };

      img.onerror = () => reject(new Error('Could not load image'));
      img.src = event.target?.result as string;
    };

    reader.onerror = () => reject(new Error('Could not read file'));
    reader.readAsDataURL(file);
  });
}
