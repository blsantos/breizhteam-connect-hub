
import { useState, useRef } from 'react';
import { toast } from "@/hooks/use-toast";
import { importCsvMembers } from '@/utils/csvImportUtils';

interface ImportState {
  file: File | null;
  importing: boolean;
  progress: number;
  results: {
    success: number;
    errors: number;
    logs: string[];
  };
  error: string | null;
  showLogs: boolean;
}

interface ImportActions {
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  toggleLogs: () => void;
  handleImport: () => Promise<void>;
  addLog: (message: string) => void;
  fileInputRef: React.RefObject<HTMLInputElement>;
  resetImport: () => void;
}

export const useImport = (onImportComplete: () => void): [ImportState, ImportActions] => {
  const [state, setState] = useState<ImportState>({
    file: null,
    importing: false,
    progress: 0,
    results: { 
      success: 0, 
      errors: 0,
      logs: [] 
    },
    error: null,
    showLogs: false
  });
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setState(prev => ({
        ...prev,
        file: e.target.files![0],
        error: null,
        results: { success: 0, errors: 0, logs: [] }
      }));
    }
  };

  const toggleLogs = () => {
    setState(prev => ({
      ...prev,
      showLogs: !prev.showLogs
    }));
  };

  const addLog = (message: string) => {
    setState(prev => ({
      ...prev,
      results: {
        ...prev.results,
        logs: [...prev.results.logs, message]
      }
    }));
  };

  const setProgress = (progress: number) => {
    setState(prev => ({ ...prev, progress }));
  };

  const updateResults = (success: number, errors: number) => {
    setState(prev => ({
      ...prev,
      results: {
        ...prev.results,
        success,
        errors
      }
    }));
  };

  const resetImport = () => {
    setState({
      file: null,
      importing: false,
      progress: 0,
      results: { 
        success: 0, 
        errors: 0,
        logs: [] 
      },
      error: null,
      showLogs: false
    });
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleImport = async () => {
    if (!state.file) {
      setState(prev => ({ ...prev, error: "Veuillez sélectionner un fichier CSV à importer" }));
      return;
    }

    if (!state.file.name.endsWith('.csv')) {
      setState(prev => ({ ...prev, error: "Le fichier doit être au format CSV" }));
      return;
    }

    setState(prev => ({
      ...prev,
      importing: true,
      progress: 0,
      results: { success: 0, errors: 0, logs: [] },
      error: null
    }));

    try {
      console.log("Starting CSV import with file:", state.file.name);
      
      const importResult = await importCsvMembers(
        state.file,
        setProgress,
        addLog
      );
      
      console.log("Import completed with results:", importResult);

      updateResults(importResult.success, importResult.errors);

      toast({
        title: "Importation terminée",
        description: `${importResult.success} membres importés avec succès, ${importResult.errors} erreurs.`,
        variant: importResult.success > 0 ? "default" : "destructive",
      });
      
      onImportComplete();
    } catch (err: any) {
      console.error("Import error:", err);
      setState(prev => ({ ...prev, error: `Erreur lors de l'importation: ${err.message}` }));
      toast({
        title: "Erreur d'importation",
        description: err.message,
        variant: "destructive",
      });
    } finally {
      setState(prev => ({ 
        ...prev, 
        importing: false, 
        progress: prev.results.success > 0 ? 100 : 0 
      }));
      
      // Only reset the file input if there were successes
      if (state.results.success > 0) {
        setState(prev => ({ ...prev, file: null }));
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }
    }
  };

  return [
    state,
    {
      handleFileChange,
      toggleLogs,
      handleImport,
      addLog,
      fileInputRef,
      resetImport
    }
  ];
};
