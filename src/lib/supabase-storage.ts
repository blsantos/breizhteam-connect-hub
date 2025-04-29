
import { supabase } from './supabase';

// Helper function to check if a bucket exists and create it if it doesn't
export const ensureStorageBucket = async (bucketName: string, isPublic: boolean = false) => {
  try {
    console.log(`Checking if bucket ${bucketName} exists...`);
    
    // Try to get bucket details to see if it exists
    const { data: bucket, error } = await supabase.storage.getBucket(bucketName);
    
    // If bucket doesn't exist, create it
    if (error && error.message.includes('The resource was not found')) {
      console.log(`Bucket ${bucketName} not found, creating it...`);
      
      const { data, error: createError } = await supabase.storage.createBucket(bucketName, {
        public: isPublic,
        fileSizeLimit: 5242880, // 5MB in bytes
      });
      
      if (createError) {
        console.error('Error creating bucket:', createError);
        throw createError;
      }
      
      console.log(`Bucket ${bucketName} created successfully`, data);
      
      // Add a public policy if the bucket should be public
      if (isPublic) {
        console.log(`Setting public policy for bucket ${bucketName}...`);
        // Define storage policies to allow public read access to the bucket
        const { error: policyError } = await supabase.storage.from(bucketName).createPolicy('public-read', {
          name: 'public-read',
          definition: {
            role: '*',
            statement: 'SELECT',
            effect: 'ALLOW',
            resources: [`${bucketName}/*`]
          }
        });
        
        if (policyError) {
          console.error('Error setting bucket policy:', policyError);
        } else {
          console.log(`Public policy set for bucket ${bucketName}`);
        }
      }
      
      return data;
    }
    
    console.log(`Bucket ${bucketName} already exists`);
    return bucket;
  } catch (error) {
    console.error('Error in ensureStorageBucket:', error);
    throw error;
  }
};

// Initialize storage with required buckets
export const initStorage = async () => {
  try {
    console.log('Initializing storage buckets...');
    
    // Create profiles bucket as public
    await ensureStorageBucket('profiles', true);
    
    console.log('Storage initialization complete');
  } catch (error) {
    console.error('Storage initialization failed:', error);
  }
};

// Helper function to upload avatar
export const uploadAvatar = async (userId: string, file: File) => {
  try {
    console.log('Uploading avatar for user:', userId);
    
    // Ensure profiles bucket exists
    await ensureStorageBucket('profiles', true);
    
    const fileExt = file.name.split('.').pop();
    const filePath = `avatars/${userId}-${Date.now()}.${fileExt}`;
    
    // Upload the file
    const { data, error } = await supabase.storage
      .from('profiles')
      .upload(filePath, file);
      
    if (error) {
      console.error('Avatar upload error:', error);
      throw error;
    }
    
    // Get public URL
    const { data: publicUrlData } = supabase.storage
      .from('profiles')
      .getPublicUrl(filePath);
    
    console.log('Avatar uploaded successfully:', publicUrlData.publicUrl);
    return publicUrlData.publicUrl;
  } catch (error) {
    console.error('Error in uploadAvatar:', error);
    throw error;
  }
};
