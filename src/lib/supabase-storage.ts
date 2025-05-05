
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
      
      // If bucket is public, explicitly add policies
      if (isPublic) {
        await addPublicBucketPolicies(bucketName);
      } else {
        await addPrivateBucketPolicies(bucketName);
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
            
            // Ensure public policies exist even for an existing bucket
            await addPublicBucketPolicies(bucketName);
          }
        }
      }
      
      return bucketsList.find(bucket => bucket.name === bucketName);
    }
  } catch (error) {
    console.error('Error in ensureStorageBucket:', error);
    throw error;
  }
};

// Add public policies for a storage bucket (avatars, public files, etc.)
const addPublicBucketPolicies = async (bucketName: string) => {
  try {
    console.log(`Setting up public storage policies for bucket: ${bucketName}`);
    
    // Policy for INSERT - allows authenticated users to upload 
    const { error: insertPolicyError } = await supabase.storage
      .from(bucketName)
      .createPolicy('authenticated users can upload', {
        name: `${bucketName}_insert_policy`,
        definition: "((bucket_id = '${bucketName}'::text))",
        action: 'INSERT',
        role: 'authenticated'
      });
    
    if (insertPolicyError) {
      console.log('INSERT policy error:', insertPolicyError);
    }
    
    // Policy for SELECT - allows anyone to view files
    const { error: selectPolicyError } = await supabase.storage
      .from(bucketName)
      .createPolicy('public read access', {
        name: `${bucketName}_select_policy`,
        definition: "((bucket_id = '${bucketName}'::text))",
        action: 'SELECT',
        role: 'anon'
      });
    
    if (selectPolicyError) {
      console.log('SELECT policy error:', selectPolicyError);
    }
    
    // Policy for UPDATE - allows authenticated users to update their files
    const { error: updatePolicyError } = await supabase.storage
      .from(bucketName)
      .createPolicy('authenticated users can update', {
        name: `${bucketName}_update_policy`,
        definition: "((bucket_id = '${bucketName}'::text))",
        action: 'UPDATE',
        role: 'authenticated'
      });
    
    if (updatePolicyError) {
      console.log('UPDATE policy error:', updatePolicyError);
    }
    
    // Policy for DELETE - allows authenticated users to delete their files
    const { error: deletePolicyError } = await supabase.storage
      .from(bucketName)
      .createPolicy('authenticated users can delete', {
        name: `${bucketName}_delete_policy`,
        definition: "((bucket_id = '${bucketName}'::text))",
        action: 'DELETE',
        role: 'authenticated'
      });
    
    if (deletePolicyError) {
      console.log('DELETE policy error:', deletePolicyError);
    }
    
    console.log('Public storage policies setup completed');
  } catch (error) {
    console.error('Error adding public bucket policies:', error);
  }
};

// Add private policies for a storage bucket (private files)
const addPrivateBucketPolicies = async (bucketName: string) => {
  try {
    console.log(`Setting up private storage policies for bucket: ${bucketName}`);
    
    // Policy for INSERT - only allow users to upload their own files
    const { error: insertPolicyError } = await supabase.storage
      .from(bucketName)
      .createPolicy('users can upload their own files', {
        name: `${bucketName}_insert_policy`,
        definition: "((bucket_id = '${bucketName}'::text) AND (auth.uid() = owner))",
        action: 'INSERT',
        role: 'authenticated'
      });
    
    if (insertPolicyError) {
      console.log('INSERT policy error:', insertPolicyError);
    }
    
    // Policy for SELECT - only allow users to view their own files
    const { error: selectPolicyError } = await supabase.storage
      .from(bucketName)
      .createPolicy('users can view their own files', {
        name: `${bucketName}_select_policy`,
        definition: "((bucket_id = '${bucketName}'::text) AND (auth.uid() = owner))",
        action: 'SELECT',
        role: 'authenticated'
      });
    
    if (selectPolicyError) {
      console.log('SELECT policy error:', selectPolicyError);
    }
    
    // Policy for UPDATE - only allow users to update their own files
    const { error: updatePolicyError } = await supabase.storage
      .from(bucketName)
      .createPolicy('users can update their own files', {
        name: `${bucketName}_update_policy`,
        definition: "((bucket_id = '${bucketName}'::text) AND (auth.uid() = owner))",
        action: 'UPDATE',
        role: 'authenticated'
      });
    
    if (updatePolicyError) {
      console.log('UPDATE policy error:', updatePolicyError);
    }
    
    // Policy for DELETE - only allow users to delete their own files
    const { error: deletePolicyError } = await supabase.storage
      .from(bucketName)
      .createPolicy('users can delete their own files', {
        name: `${bucketName}_delete_policy`,
        definition: "((bucket_id = '${bucketName}'::text) AND (auth.uid() = owner))",
        action: 'DELETE',
        role: 'authenticated'
      });
    
    if (deletePolicyError) {
      console.log('DELETE policy error:', deletePolicyError);
    }
    
    console.log('Private storage policies setup completed');
  } catch (error) {
    console.error('Error adding private bucket policies:', error);
  }
};

// Check authentication before storage operations
export const checkAuthBeforeStorage = async () => {
  try {
    // Check if user is logged in
    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
    
    if (sessionError) {
      console.error('Session error:', sessionError);
      throw new Error('Problème d\'authentification. Veuillez vous reconnecter.');
    }
    
    if (!sessionData.session) {
      console.error('No active session found');
      throw new Error('Session expirée. Veuillez vous reconnecter.');
    }
    
    // Check if token is valid
    const expiresAt = sessionData.session.expires_at;
    const now = Math.floor(Date.now() / 1000);
    
    if (expiresAt && expiresAt < now) {
      console.log('Token expired, attempting to refresh...');
      
      // Try to refresh token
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
    
    // Create profiles bucket as public - this is important because we want anyone to see avatars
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
    
    // Check authentication before upload
    const user = await checkAuthBeforeStorage();
    
    if (!user) {
      throw new Error('User not authenticated');
    }
    
    // Extra validation check to ensure user is uploading their own avatar
    if (user.id !== userId) {
      throw new Error('Not authorized to upload for this user');
    }
    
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
      console.error('Avatar upload error details:', error);
      
      if (error.message.includes('row-level security policy') || error.message.includes('violates row-level')) {
        throw new Error('Problème d\'autorisation avec le stockage. Veuillez vous reconnecter.');
      } else if (error.message.includes('JWT')) {
        throw new Error('Session expirée. Veuillez vous reconnecter.');
      } else if (error.message.includes('storage')) {
        throw new Error('Erreur de stockage. Veuillez vérifier votre connexion et réessayer.');
      }
      
      throw error;
    }
    
    console.log('Upload successful, getting public URL');
    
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
