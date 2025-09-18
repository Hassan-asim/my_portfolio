import { storage } from '../firebase/firebaseConfig';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';

class PDFUploadService {
  constructor() {
    this.storage = storage;
  }

  // Upload PDF to Firebase Storage
  async uploadPDF(file, folder = 'resume') {
    if (!this.storage) {
      throw new Error('Firebase Storage not initialized');
    }

    if (!file) {
      throw new Error('No file provided');
    }

    // Validate file type
    const allowedTypes = ['application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      throw new Error('Invalid file type. Only PDF files are allowed.');
    }

    // Validate file size (max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      throw new Error('File size too large. Maximum size is 10MB.');
    }

    try {
      // Create a unique filename
      const timestamp = Date.now();
      const fileName = `${folder}/resume_${timestamp}.pdf`;

      // Create storage reference
      const storageRef = ref(this.storage, fileName);

      // Upload file
      const snapshot = await uploadBytes(storageRef, file);

      // Get download URL
      const downloadURL = await getDownloadURL(snapshot.ref);

      return {
        url: downloadURL,
        path: fileName,
        name: file.name,
        size: file.size,
        type: file.type
      };
    } catch (error) {
      console.error('Error uploading PDF:', error);
      throw new Error(`Failed to upload PDF: ${error.message}`);
    }
  }

  // Delete PDF from Firebase Storage
  async deletePDF(pdfPath) {
    if (!this.storage) {
      throw new Error('Firebase Storage not initialized');
    }

    if (!pdfPath) {
      throw new Error('No PDF path provided');
    }

    try {
      const pdfRef = ref(this.storage, pdfPath);
      await deleteObject(pdfRef);
      return true;
    } catch (error) {
      console.error('Error deleting PDF:', error);
      throw new Error(`Failed to delete PDF: ${error.message}`);
    }
  }

  // Get PDF info from URL
  getPDFInfo(url) {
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
const pdfUploadService = new PDFUploadService();
export default pdfUploadService;
