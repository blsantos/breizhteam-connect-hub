
import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { supabase } from '@/lib/supabase';
import { Upload, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from '@/components/ui/card';

interface MembersImportProps {
  onImportComplete: () => void;
}

const MembersImport: React.FC<MembersImportProps> = ({ onImportComplete }) => {
  const [file, setFile] = useState<File | null>(null);
  const [importing, setImporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState<{ success: number; errors: number; logs: string[] }>({ 
    success: 0, 
    errors: 0,
    logs: [] 
  });
  const [error, setError] = useState<string | null>(null);
  const [showLogs, setShowLogs] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
      setError(null);
      setResults({ success: 0, errors: 0, logs: [] });
    }
  };

  const toggleLogs = () => {
    setShowLogs(!showLogs);
  };

  const addLog = (message: string) => {
    setResults(prev => ({
      ...prev,
      logs: [...prev.logs, message]
    }));
  };

  const handleImport = async () => {
    if (!file) {
      setError("Veuillez sélectionner un fichier CSV à importer");
      return;
    }

    if (!file.name.endsWith('.csv')) {
      setError("Le fichier doit être au format CSV");
      return;
    }

    setImporting(true);
    setProgress(0);
    setResults({ success: 0, errors: 0, logs: [] });
    setError(null);

    try {
      const text = await file.text();
      const rows = text.split('\n');
      const headers = rows[0].split(',').map(header => header.trim().toLowerCase().replace(/"/g, ''));
      
      // Map Airtable fields to database fields
      const fieldMap: Record<string, string> = {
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
      };

      addLog(`Import démarré avec ${rows.length - 1} lignes à traiter`);
      
      let successCount = 0;
      let errorCount = 0;

      // Process each row (skip header)
      for (let i = 1; i < rows.length; i++) {
        if (!rows[i].trim()) {
          addLog(`Ligne ${i}: Ignorée (vide)`);
          continue; // Skip empty rows
        }
        
        // Split the row values, handling quoted values correctly
        const values = rows[i].match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g) || [];
        const cleanValues = values.map(val => val.replace(/^"|"$/g, '').trim());
        
        const member: Record<string, any> = {};
        
        // Map CSV values to database fields
        headers.forEach((header, index) => {
          if (index < cleanValues.length) {
            const field = fieldMap[header] || header;
            if (cleanValues[index] && cleanValues[index] !== 'NaN' && cleanValues[index] !== 'nan' && cleanValues[index] !== 'None') {
              member[field] = cleanValues[index];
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
        
        // Ensure required fields
        if (!member.email) {
          addLog(`Ligne ${i}: Erreur - Email manquant`);
          errorCount++;
          continue;
        }

        if (!member.full_name) {
          addLog(`Ligne ${i}: Attention - Nom complet manquant pour ${member.email}`);
          // Try to use email as full_name if missing
          member.full_name = member.email.split('@')[0];
        }
        
        // Status defaults to active if not specified
        if (!member.status) {
          member.status = 'active';
        }
        
        try {
          // Check if member already exists
          const { data: existingMember, error: fetchError } = await supabase
            .from('members')
            .select('id')
            .eq('email', member.email)
            .maybeSingle();
          
          let result;
          
          if (existingMember) {
            // Update existing member
            const { error: updateError } = await supabase
              .from('members')
              .update(member)
              .eq('id', existingMember.id);
            
            if (updateError) {
              throw updateError;
            }
            
            addLog(`Ligne ${i}: Membre mis à jour avec succès: ${member.email}`);
            successCount++;
          } else {
            // Insert new member
            const { error: insertError } = await supabase.from('members').insert([member]);
            
            if (insertError) {
              throw insertError;
            }
            
            addLog(`Ligne ${i}: Nouveau membre ajouté: ${member.email}`);
            successCount++;
          }
        } catch (err: any) {
          console.error("Error processing member:", err);
          addLog(`Ligne ${i}: Erreur lors du traitement de ${member.email}: ${err.message}`);
          errorCount++;
        }
        
        // Update progress
        const newProgress = Math.floor((i / (rows.length - 1)) * 100);
        setProgress(newProgress);
        setResults(prev => ({ ...prev, success: successCount, errors: errorCount }));
      }

      toast({
        title: "Importation terminée",
        description: `${successCount} membres importés avec succès, ${errorCount} erreurs.`,
        variant: successCount > 0 ? "default" : "destructive",
      });
      
      onImportComplete();
    } catch (err: any) {
      console.error("Import error:", err);
      setError(`Erreur lors de l'importation: ${err.message}`);
      toast({
        title: "Erreur d'importation",
        description: err.message,
        variant: "destructive",
      });
    } finally {
      setImporting(false);
      setProgress(100);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      setFile(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col space-y-2">
        <label htmlFor="csv-file" className="text-sm font-medium">
          Fichier CSV
        </label>
        <input
          ref={fileInputRef}
          id="csv-file"
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          className="file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-primary file:text-white hover:file:bg-primary/90 cursor-pointer"
        />
        <p className="text-sm text-muted-foreground">
          Importez votre fichier CSV d'Airtable pour mettre à jour les membres.
        </p>
        <Alert>
          <Info className="h-4 w-4" />
          <AlertTitle>Format attendu</AlertTitle>
          <AlertDescription>
            Le fichier CSV devrait contenir les colonnes telles que E-mail, Nom, Prénom, Entreprise, Domaine d'activité, etc.
            Les colonnes seront automatiquement mappées aux champs correspondants dans la base de données.
          </AlertDescription>
        </Alert>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Erreur</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {importing && (
        <div className="space-y-2">
          <Progress value={progress} />
          <p className="text-sm text-muted-foreground">
            Importation en cours... {progress}%
          </p>
        </div>
      )}

      {(results.success > 0 || results.errors > 0) && !importing && (
        <Alert variant={results.errors > 0 ? "destructive" : "default"}>
          {results.errors > 0 ? (
            <AlertTriangle className="h-4 w-4" />
          ) : (
            <CheckCircle className="h-4 w-4" />
          )}
          <AlertTitle>Résultat de l'importation</AlertTitle>
          <AlertDescription>
            {results.success} membres importés avec succès.
            {results.errors > 0 && ` ${results.errors} erreurs rencontrées.`}
            <Button 
              variant="link" 
              onClick={toggleLogs} 
              className="p-0 h-auto font-normal ml-2"
            >
              {showLogs ? "Masquer les logs" : "Afficher les logs"}
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {showLogs && results.logs.length > 0 && (
        <Card className="mt-4">
          <CardContent className="pt-4">
            <div className="max-h-60 overflow-y-auto text-xs font-mono p-2 bg-muted rounded-md">
              {results.logs.map((log, index) => (
                <div key={index} className={`py-0.5 ${log.includes('Erreur') ? 'text-red-500' : log.includes('Attention') ? 'text-amber-500' : ''}`}>
                  {log}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Button
        onClick={handleImport}
        disabled={importing || !file}
        className="mt-4"
      >
        <Upload className="mr-2 h-4 w-4" />
        {importing ? "Importation en cours..." : "Importer"}
      </Button>
    </div>
  );
};

export default MembersImport;
