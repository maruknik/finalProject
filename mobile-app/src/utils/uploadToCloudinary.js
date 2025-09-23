import { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY } from '../config/cloudinaryConfig';

const UPLOAD_PRESET = 'ml_default'; 

export const uploadToCloudinary = async (imageUri) => {
  try {
    if (!imageUri.startsWith('file://')) {
      throw new Error('Invalid file URI');
    }

    console.log('📤 Uploading to Cloudinary:', {
      imageUri,
      CLOUDINARY_CLOUD_NAME,
      UPLOAD_PRESET,
    });

    const formData = new FormData();
    formData.append('file', {
      uri: imageUri,
      type: 'image/jpeg',
      name: 'upload.jpg',
    });
    formData.append('upload_preset', UPLOAD_PRESET);
    formData.append('cloud_name', CLOUDINARY_CLOUD_NAME);
    formData.append('api_key', CLOUDINARY_API_KEY);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
      {
        method: 'post',
        body: formData,
      }
    );
    const result = await response.json();

    console.log('✅ Cloudinary Response:', result.secure_url);
    return result.secure_url;
  } catch (error) {
    console.error('❌ Cloudinary Upload Error:', error.message);
    throw error;
  }
};