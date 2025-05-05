
import { supabase } from './supabase';

// Helper function to check if a bucket exists and create it if it doesn't
export const ensureStorageBucket = async (bucketName: string, isPublic: boolean = false) => {
  try {
    console.log(`Checking if bucket ${bucketName} exists...`);
    
    // First, check if the bucket exists by listing all buckets
    const { data: bucketsList, error: listError } = await supabase.storage.listBuckets();
    
    if (listError) {
      console.error('Error listing buckets:', listError);
      throw listError;
    }
    
    // Check if our bucket exists in the list
    const bucketExists = bucketsList.some(bucket => bucket.name === bucketName);
    
    if (!bucketExists) {
      console.log(`Bucket ${bucketName} not found, creating it...`);
      
      // Create the bucket if it doesn't exist
      const { data, error: createError } = await supabase.storage.createBucket(bucketName, {
        public: isPublic,
        fileSizeLimit: 5242880, // 5MB in bytes
      });
      
      if (createError) {
        console.error('Error creating bucket:', createError);
        throw createError;
      }
      
      console.log(`Bucket ${bucketName} created successfully`, data);
      
      // Explicitly add policies for the bucket
      if (isPublic) {
        await addBucketPolicies(bucketName);
      }
      
      return data;
    } else {
      console.log(`Bucket ${bucketName} already exists`);
      
      // If the bucket exists but needs to be public and isn't, update it
      if (isPublic) {
        const { data: bucket } = await supabase.storage.getBucket(bucketName);
        
        if (bucket && !bucket.public) {
          console.log(`Updating bucket ${bucketName} to be public...`);
          
          const { error: updateError } = await supabase.storage.updateBucket(bucketName, {
            public: true
          });
          
          if (updateError) {
            console.error('Error updating bucket visibility:', updateError);
          } else {
            console.log(`Public access set for bucket ${bucketName}`);
          }
        }
        
        // Ensure policies exist for existing bucket
        await addBucketPolicies(bucketName);
      }
      
      return bucketsList.find(bucket => bucket.name === bucketName);
    }
  } catch (error) {
    console.error('Error in ensureStorageBucket:', error);
    throw error;
  }
};

// Add policies for avatars bucket to allow users to read and write their own avatars
const addBucketPolicies = async (bucketName: string) => {
  try {
    console.log(`Setting up storage policies for bucket: ${bucketName}`);
    
    // This code uses the SQL API to create policies directly
    // First create a policy that allows authenticated users to upload and update their avatars
    const { error: uploadPolicyError } = await supabase.rpc('create_storage_policy', {
      bucket_name: bucketName,
      policy_name: `${bucketName}_upload_policy`,
      definition: "((bucket_id = '${bucketName}'::text) AND (auth.uid() = owner))",
      operation: 'INSERT'
    });
    
    if (uploadPolicyError) {
      console.log('Policy might already exist or error:', uploadPolicyError);
      // Continue even if there's an error, as the policy might already exist
    }

    // Policy for update
    const { error: updatePolicyError } = await supabase.rpc('create_storage_policy', {
      bucket_name: bucketName,
      policy_name: `${bucketName}_update_policy`,
      definition: "((bucket_id = '${bucketName}'::text) AND (auth.uid() = owner))",
      operation: 'UPDATE'
    });
    
    if (updatePolicyError) {
      console.log('Update policy might already exist or error:', updatePolicyError);
    }
    
    // Policy for select/view - allows anyone to view the files in this bucket
    const { error: selectPolicyError } = await supabase.rpc('create_storage_policy', {
      bucket_name: bucketName,
      policy_name: `${bucketName}_select_policy`,
      definition: "((bucket_id = '${bucketName}'::text))",
      operation: 'SELECT'
    });
    
    if (selectPolicyError) {
      console.log('Select policy might already exist or error:', selectPolicyError);
    }
    
    // Policy for delete - allows users to delete their own files
    const { error: deletePolicyError } = await supabase.rpc('create_storage_policy', {
      bucket_name: bucketName,
      policy_name: `${bucketName}_delete_policy`,
      definition: "((bucket_id = '${bucketName}'::text) AND (auth.uid() = owner))",
      operation: 'DELETE'
    });
    
    if (deletePolicyError) {
      console.log('Delete policy might already exist or error:', deletePolicyError);
    }
    
    console.log('Storage policies setup completed');
  } catch (error) {
    console.error('Error adding bucket policies:', error);
    // Don't throw here as we want to continue even if policies fail
  }
};

// Vérifie l'authentification de l'utilisateur avant les opérations de stockage
export const checkAuthBeforeStorage = async () => {
  try {
    // Vérifie si l'utilisateur est connecté
    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
    
    if (sessionError) {
      console.error('Session error:', sessionError);
      throw new Error('Problème d\'authentification. Veuillez vous reconnecter.');
    }
    
    if (!sessionData.session) {
      console.error('No active session found');
      throw new Error('Session expirée. Veuillez vous reconnecter.');
    }
    
    // Vérifie si le token est valide
    const expiresAt = sessionData.session.expires_at;
    const now = Math.floor(Date.now() / 1000);
    
    if (expiresAt && expiresAt < now) {
      console.log('Token expired, attempting to refresh...');
      
      // Tentative de rafraîchissement du token
      const { data: refreshData, error: refreshError } = await supabase.auth.refreshSession();
      
      if (refreshError || !refreshData.session) {
        console.error('Error refreshing token:', refreshError);
        throw new Error('Impossible de rafraîchir votre session. Veuillez vous reconnecter.');
      }
      
      console.log('Token refreshed successfully');
      return refreshData.session.user;
    }
    
    return sessionData.session.user;
  } catch (error) {
    console.error('Auth check error:', error);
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
    
    // Vérifier l'authentification avant l'upload
    await checkAuthBeforeStorage();
    
    // Ensure profiles bucket exists with proper policies
    await ensureStorageBucket('profiles', true);
    
    const fileExt = file.name.split('.').pop();
    const filePath = `avatars/${userId}-${Date.now()}.${fileExt}`;
    
    console.log('Uploading to path:', filePath);
    
    // Upload the file
    const { data, error } = await supabase.storage
      .from('profiles')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: true
      });
      
    if (error) {
      console.error('Avatar upload error:', error);
      
      // Provide more detailed error messages
      if (error.message.includes('row-level security policy') || error.message.includes('violates row-level')) {
        throw new Error('Problème d\'autorisation avec le stockage. Veuillez vous reconnecter.');
      } else if (error.message.includes('JWT')) {
        throw new Error('Session expirée. Veuillez vous reconnecter.');
      } else if (error.message.includes('storage')) {
        throw new Error('Erreur de stockage. Veuillez vérifier votre connexion et réessayer.');
      }
      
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
