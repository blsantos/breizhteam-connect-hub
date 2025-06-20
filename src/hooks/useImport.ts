
import { useState, useRef } from 'react';
import { toast } from "sonner";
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
    const file = e.target.files?.[0];
    if (file) {
      setState(prev => ({
        ...prev,
        file,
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

    if (!state.file.name.toLowerCase().endsWith('.csv')) {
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

      if (importResult.success > 0) {
        toast.success(`${importResult.success} membres importés avec succès`);
      }
      
      if (importResult.errors > 0) {
        toast.error(`${importResult.errors} erreurs rencontrées lors de l'importation`);
      }
      
      onImportComplete();
    } catch (err: any) {
      console.error("Import error:", err);
      const errorMessage = err.message || "Erreur inconnue lors de l'importation";
      setState(prev => ({ ...prev, error: errorMessage }));
      toast.error(errorMessage);
    } finally {
      setState(prev => ({ 
        ...prev, 
        importing: false, 
        progress: prev.results.success > 0 ? 100 : 0 
      }));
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
