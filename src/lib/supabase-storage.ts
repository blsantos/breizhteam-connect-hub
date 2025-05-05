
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
      
      // Note: policies must be set up in database migrations, not through the JavaScript client
      console.log(`Note: You may need to manually set up policies for bucket ${bucketName} 
                   in the Supabase dashboard or through SQL migrations.`);
      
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
      }
      
      return bucketsList.find(bucket => bucket.name === bucketName);
    }
  } catch (error) {
    console.error('Error in ensureStorageBucket:', error);
    throw error;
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
