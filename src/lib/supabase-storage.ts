
import { supabase } from './supabase';

// Helper function to check if a bucket exists and create it if it doesn't
export const ensureStorageBucket = async (bucketName: string, isPublic: boolean = false) => {
  try {
    // Try to get bucket details to see if it exists
    const { data: bucket, error } = await supabase.storage.getBucket(bucketName);
    
    // If bucket doesn't exist, create it
    if (error && error.message.includes('The resource was not found')) {
      const { data, error: createError } = await supabase.storage.createBucket(bucketName, {
        public: isPublic,
        fileSizeLimit: 5242880, // 5MB in bytes
      });
      
      if (createError) {
        console.error('Error creating bucket:', createError);
        throw createError;
      }
      
      console.log(`Bucket ${bucketName} created successfully`, data);
      
      // Set public bucket policy if needed
      if (isPublic) {
        const { error: policyError } = await supabase.storage.from(bucketName).createSignedUrl('dummy.txt', 1);
        if (policyError && !policyError.message.includes('The resource was not found')) {
          console.error('Error checking bucket policy:', policyError);
        }
      }
      
      return data;
    }
    
    return bucket;
  } catch (error) {
    console.error('Error in ensureStorageBucket:', error);
    throw error;
  }
};

// Initialize storage with required buckets
export const initStorage = async () => {
  try {
    // Create profiles bucket as public
    await ensureStorageBucket('profiles', true);
    console.log('Storage initialization complete');
  } catch (error) {
    console.error('Storage initialization failed:', error);
  }
};
