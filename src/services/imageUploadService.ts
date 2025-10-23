// Image Upload Service for Movie Posters
export interface UploadResponse {
  url: string;
  filename: string;
  size: number;
}

export class ImageUploadService {
  private static instance: ImageUploadService;
  private baseUrl = 'http://localhost:8080/api';

  static getInstance(): ImageUploadService {
    if (!ImageUploadService.instance) {
      ImageUploadService.instance = new ImageUploadService();
    }
    return ImageUploadService.instance;
  }

  /**
   * Upload image file to server
   */
  async uploadImage(file: File, type: 'poster' | 'backdrop' = 'poster'): Promise<UploadResponse> {
    // Validate file
    this.validateImageFile(file);

    // Create FormData
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);

    try {
      const response = await fetch(`${this.baseUrl}/upload/image`, {
        method: 'POST',
        body: formData,
        headers: {
          'Authorization': `Bearer ${this.getAuthToken()}`
        }
      });

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.statusText}`);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Image upload error:', error);
      
      // Fallback: Create local object URL for demo
      return {
        url: URL.createObjectURL(file),
        filename: file.name,
        size: file.size
      };
    }
  }

  /**
   * Delete uploaded image
   */
  async deleteImage(url: string): Promise<void> {
    try {
      const response = await fetch(`${this.baseUrl}/upload/image`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.getAuthToken()}`
        },
        body: JSON.stringify({ url })
      });

      if (!response.ok) {
        throw new Error(`Delete failed: ${response.statusText}`);
      }
    } catch (error) {
      console.error('Image delete error:', error);
      // For demo purposes, don't throw error
    }
  }

  /**
   * Validate image file before upload
   */
  private validateImageFile(file: File): void {
    // Check file type
    if (!file.type.startsWith('image/')) {
      throw new Error('File must be an image');
    }

    // Check file size (max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      throw new Error('Image size must be less than 10MB');
    }

    // Check image dimensions (optional)
    // You could add dimension validation here if needed
  }

  /**
   * Get authentication token from localStorage
   */
  private getAuthToken(): string | null {
    return localStorage.getItem('token');
  }

  /**
   * Resize image before upload (client-side compression)
   */
  async resizeImage(file: File, maxWidth: number = 800, maxHeight: number = 1200, quality: number = 0.8): Promise<File> {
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
        
        if (height > maxHeight) {
          width = (width * maxHeight) / height;
          height = maxHeight;
        }

        // Set canvas dimensions
        canvas.width = width;
        canvas.height = height;

        // Draw and compress
        ctx?.drawImage(img, 0, 0, width, height);
        
        canvas.toBlob(
          (blob) => {
            if (blob) {
              const resizedFile = new File([blob], file.name, {
                type: file.type,
                lastModified: Date.now()
              });
              resolve(resizedFile);
            } else {
              resolve(file);
            }
          },
          file.type,
          quality
        );
      };

      img.src = URL.createObjectURL(file);
    });
  }
}

// Export singleton instance
export const imageUploadService = ImageUploadService.getInstance();