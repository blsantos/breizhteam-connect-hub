
import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { supabase } from '@/lib/supabase';
import { Upload, AlertTriangle, CheckCircle } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

interface MembersImportProps {
  onImportComplete: () => void;
}

const MembersImport: React.FC<MembersImportProps> = ({ onImportComplete }) => {
  const [file, setFile] = useState<File | null>(null);
  const [importing, setImporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState<{ success: number; errors: number }>({ success: 0, errors: 0 });
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
      setError(null);
    }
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
    setResults({ success: 0, errors: 0 });
    setError(null);

    try {
      const text = await file.text();
      const rows = text.split('\n');
      const headers = rows[0].split(',').map(header => header.trim().toLowerCase().replace(/"/g, ''));
      
      // Map CSV headers to database fields
      const fieldMap: Record<string, string> = {
        nom: 'full_name',
        name: 'full_name',
        entreprise: 'company',
        company: 'company',
        poste: 'position',
        position: 'position',
        'secteur d\'activité': 'business_area',
        'business area': 'business_area',
        secteur: 'business_area',
        téléphone: 'phone',
        phone: 'phone',
        email: 'email',
        courriel: 'email',
        bio: 'bio',
        website: 'website',
        site: 'website',
        linkedin: 'linkedin_url',
        twitter: 'twitter_url',
        facebook: 'facebook_url',
        instagram: 'instagram_url',
        status: 'status'
      };

      let successCount = 0;
      let errorCount = 0;

      // Process each row (skip header)
      for (let i = 1; i < rows.length; i++) {
        if (!rows[i].trim()) continue; // Skip empty rows
        
        const values = rows[i].split(',').map(value => value.trim().replace(/"/g, ''));
        const member: Record<string, any> = {};
        
        // Map CSV values to database fields
        headers.forEach((header, index) => {
          const field = fieldMap[header] || header;
          if (values[index]) {
            member[field] = values[index];
          }
        });
        
        // Ensure required fields
        if (!member.full_name) {
          errorCount++;
          continue;
        }
        
        // Status defaults to active if not specified
        if (!member.status) {
          member.status = 'active';
        }
        
        try {
          const { error } = await supabase.from('members').insert([member]);
          
          if (error) {
            console.error("Error inserting member:", error);
            errorCount++;
          } else {
            successCount++;
          }
        } catch (err) {
          console.error("Error inserting member:", err);
          errorCount++;
        }
        
        // Update progress
        const newProgress = Math.floor((i / (rows.length - 1)) * 100);
        setProgress(newProgress);
        setResults({ success: successCount, errors: errorCount });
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
          Le fichier CSV doit contenir au minimum une colonne 'nom' ou 'name'.
        </p>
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
          </AlertDescription>
        </Alert>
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
