import { storage } from '../firebase/firebaseConfig';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';

class ImageUploadService {
  constructor() {
    this.storage = storage;
  }

  // Upload image to Firebase Storage
  async uploadImage(file, folder = 'projects') {
    if (!this.storage) {
      throw new Error('Firebase Storage not initialized');
    }

    if (!file) {
      throw new Error('No file provided');
    }

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      throw new Error('Invalid file type. Only JPEG, PNG, WebP, and GIF are allowed.');
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      throw new Error('File size too large. Maximum size is 5MB.');
    }

    try {
      // Create a unique filename
      const timestamp = Date.now();
      const randomString = Math.random().toString(36).substring(2, 15);

      // Derive extension safely
      let extension = 'bin';
      if (file && typeof file.name === 'string' && file.name.includes('.')) {
        extension = file.name.split('.').pop();
      } else if (typeof file.type === 'string') {
        const map = {
          'image/jpeg': 'jpg',
          'image/jpg': 'jpg',
          'image/png': 'png',
          'image/webp': 'webp',
          'image/gif': 'gif'
        };
        extension = map[file.type] || 'bin';
      }
      const fileName = `${folder}/${timestamp}_${randomString}.${extension}`;

      // Create storage reference
      const storageRef = ref(this.storage, fileName);

      // Upload file
      const snapshot = await uploadBytes(storageRef, file);

      // Get download URL
      const downloadURL = await getDownloadURL(snapshot.ref);

      return {
        url: downloadURL,
        path: fileName,
        name: typeof file.name === 'string' ? file.name : `${timestamp}.${extension}`,
        size: file.size,
        type: file.type
      };
    } catch (error) {
      console.error('Error uploading image:', error);
      throw new Error(`Failed to upload image: ${error.message}`);
    }
  }

  // Delete image from Firebase Storage
  async deleteImage(imagePath) {
    if (!this.storage) {
      throw new Error('Firebase Storage not initialized');
    }

    if (!imagePath) {
      throw new Error('No image path provided');
    }

    try {
      const imageRef = ref(this.storage, imagePath);
      await deleteObject(imageRef);
      return true;
    } catch (error) {
      console.error('Error deleting image:', error);
      throw new Error(`Failed to delete image: ${error.message}`);
    }
  }

  // Compress image before upload
  async compressImage(file, maxWidth = 1200, quality = 0.8) {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();

      img.onload = () => {
        // Calculate new dimensions
        let { width, height } = img;
        
        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }

        // Set canvas dimensions
        canvas.width = width;
        canvas.height = height;

        // Draw and compress
        ctx.drawImage(img, 0, 0, width, height);
        
        canvas.toBlob(
          (blob) => {
            resolve(blob);
          },
          file.type,
          quality
        );
      };

      img.src = URL.createObjectURL(file);
    });
  }

  // Upload multiple images
  async uploadMultipleImages(files, folder = 'projects') {
    if (!Array.isArray(files)) {
      throw new Error('Files must be an array');
    }

    const uploadPromises = files.map(file => this.uploadImage(file, folder));
    
    try {
      const results = await Promise.all(uploadPromises);
      return results;
    } catch (error) {
      console.error('Error uploading multiple images:', error);
      throw new Error(`Failed to upload images: ${error.message}`);
    }
  }

  // Get image info from URL
  getImageInfo(url) {
    try {
      const urlObj = new URL(url);
      const pathParts = urlObj.pathname.split('/');
      const fileName = pathParts[pathParts.length - 1];
      
      return {
        fileName,
        fullPath: urlObj.pathname,
        isFirebaseStorage: urlObj.hostname.includes('firebasestorage.googleapis.com')
      };
    } catch (error) {
      return {
        fileName: 'unknown',
        fullPath: url,
        isFirebaseStorage: false
      };
    }
  }
}

// Create and export singleton instance
const imageUploadService = new ImageUploadService();
export default imageUploadService;
