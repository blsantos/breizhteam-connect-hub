
import { supabase } from '@/lib/supabase';

interface ImportResult {
  success: number;
  errors: number;
  logs: string[];
}

export interface CsvMemberData {
  [key: string]: string;
}

// Maps CSV headers to database fields
export const getFieldMap = (): Record<string, string> => ({
  // Names and basic info
  'nom': 'last_name',
  'prénom': 'first_name',
  'e-mail': 'email',
  'téléphone': 'phone',
  // Business info
  'entreprise': 'company',
  'domaine d\'activité': 'business_area',
  'sphère professionnelle (from sphère pro)': 'professional_sphere',
  // Location info
  'addresse': 'address',
  'code postal': 'postal_code',
  'ville': 'city',
  'latitude': 'latitude',
  'longitude': 'longitude',
  // Profile info
  'description': 'bio',
  'type': 'member_type',
  'status': 'status',
  // Web presence
  'site web': 'website',
  'facebook': 'facebook_url',
  'instagram': 'instagram_url',
  'linkedin': 'linkedin_url',
  // Images
  'photo': 'profile_image_url',
  'logo': 'company_logo_url',
});

// Parse CSV content into structured data
export const parseCsvContent = (csvContent: string): { headers: string[], rows: string[][] } => {
  const rows = csvContent.split('\n');
  const headers = rows[0].split(',').map(header => header.trim().toLowerCase().replace(/"/g, ''));
  
  // Process data rows
  const dataRows = rows.slice(1).map(row => {
    if (!row.trim()) return [];
    
    // Split the row values, handling quoted values correctly
    const values = row.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g) || [];
    return values.map(val => val.replace(/^"|"$/g, '').trim());
  }).filter(row => row.length > 0);
  
  return { headers, rows: dataRows };
};

// Sanitize an input string to remove problematic content
const sanitizeInput = (value: string): string => {
  if (!value) return '';
  
  // Check if the value looks like a URL or phone number with excessive length
  if (value.includes('http') || 
      value.includes('v5.airtable') || 
      value.length > 100 && (value.includes('+') || /^\+?\d+/.test(value))) {
    return '';
  }
  
  // Remove any content in parentheses that looks like an airtable URL
  return value.replace(/\(https:\/\/v5\.airtableusercontent\.com\/.*?\)/g, '')
    .replace(/https:\/\/v5\.airtableusercontent\.com\/.*?(?=,|$)/g, '')
    .trim();
};

// Map CSV row data to database fields
export const mapRowToMember = (headers: string[], values: string[], fieldMap: Record<string, string>): Record<string, any> => {
  const member: Record<string, any> = {};
  
  // Map CSV values to database fields
  headers.forEach((header, index) => {
    if (index < values.length) {
      const field = fieldMap[header] || header;
      if (values[index] && 
          values[index] !== 'NaN' && 
          values[index] !== 'nan' && 
          values[index] !== 'None') {
        
        // Sanitize the value before adding it to the member object
        const sanitizedValue = sanitizeInput(values[index]);
        if (sanitizedValue) {
          member[field] = sanitizedValue;
        }
      }
    }
  });
  
  // Create full_name from first_name and last_name
  if (member.first_name || member.last_name) {
    member.full_name = [member.first_name, member.last_name].filter(Boolean).join(' ');
  }

  // Ensure email is lowercase
  if (member.email) {
    member.email = member.email.toLowerCase();
  }
  
  // Status defaults to active if not specified
  if (!member.status) {
    member.status = 'active';
  }
  
  // Validate the member has minimum required data
  if (!member.full_name && !member.email) {
    // Skip this member entirely if no name or email
    return {};
  }
  
  return member;
};

// Process a single member (create or update)
export const processMember = async (
  member: Record<string, any>, 
  addLog: (message: string) => void,
  rowIndex: number
): Promise<boolean> => {
  try {
    // Skip empty or invalid member data
    if (Object.keys(member).length === 0) {
      addLog(`Ligne ${rowIndex}: Ignorée - Données insuffisantes`);
      return false;
    }
    
    if (!member.email) {
      addLog(`Ligne ${rowIndex}: Erreur - Email manquant`);
      return false;
    }

    if (!member.full_name) {
      addLog(`Ligne ${rowIndex}: Attention - Nom complet manquant pour ${member.email}`);
      // Try to use email as full_name if missing
      member.full_name = member.email.split('@')[0];
    }
    
    // Check if member already exists
    const { data: existingMember, error: fetchError } = await supabase
      .from('members')
      .select('id')
      .eq('email', member.email)
      .maybeSingle();
    
    if (fetchError) {
      throw fetchError;
    }
    
    if (existingMember) {
      // Update existing member
      const { error: updateError } = await supabase
        .from('members')
        .update(member)
        .eq('id', existingMember.id);
      
      if (updateError) {
        throw updateError;
      }
      
      addLog(`Ligne ${rowIndex}: Membre mis à jour avec succès: ${member.email}`);
    } else {
      // Insert new member
      const { error: insertError } = await supabase.from('members').insert([member]);
      
      if (insertError) {
        throw insertError;
      }
      
      addLog(`Ligne ${rowIndex}: Nouveau membre ajouté: ${member.email}`);
    }
    
    return true;
  } catch (err: any) {
    console.error("Error processing member:", err);
    addLog(`Ligne ${rowIndex}: Erreur lors du traitement de ${member.email || 'membre inconnu'}: ${err.message}`);
    return false;
  }
};

// Main import function
export const importCsvMembers = async (
  file: File,
  setProgress: (value: number) => void,
  addLog: (message: string) => void
): Promise<ImportResult> => {
  const result: ImportResult = {
    success: 0,
    errors: 0,
    logs: []
  };

  try {
    const text = await file.text();
    const { headers, rows } = parseCsvContent(text);
    const fieldMap = getFieldMap();
    
    addLog(`Import démarré avec ${rows.length} lignes à traiter`);
    addLog(`En-têtes détectés: ${headers.join(', ')}`);
    
    for (let i = 0; i < rows.length; i++) {
      const values = rows[i];
      if (values.length === 0) continue;
      
      const member = mapRowToMember(headers, values, fieldMap);
      
      // Skip empty members
      if (Object.keys(member).length === 0) {
        addLog(`Ligne ${i + 1}: Ignorée - Données insuffisantes ou invalides`);
        result.errors++;
        continue;
      }
      
      const success = await processMember(member, addLog, i + 1);
      
      if (success) {
        result.success++;
      } else {
        result.errors++;
      }
      
      // Update progress
      const newProgress = Math.floor(((i + 1) / rows.length) * 100);
      setProgress(newProgress);
    }
    
    return result;
  } catch (err: any) {
    console.error("Import error:", err);
    addLog(`Erreur globale lors de l'importation: ${err.message}`);
    result.errors++;
    return result;
  }
};
