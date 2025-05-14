
import React from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle, CheckCircle } from 'lucide-react';
import ImportLogs from './ImportLogs';

interface ImportResultsProps {
  success: number;
  errors: number;
  logs: string[];
  showLogs: boolean;
  toggleLogs: () => void;
  importing: boolean;
}

const ImportResults: React.FC<ImportResultsProps> = ({ 
  success, 
  errors, 
  logs, 
  showLogs, 
  toggleLogs,
  importing
}) => {
  if ((success === 0 && errors === 0) || importing) return null;

  return (
    <Alert variant={errors > 0 ? "destructive" : "default"}>
      {errors > 0 ? (
        <AlertTriangle className="h-4 w-4" />
      ) : (
        <CheckCircle className="h-4 w-4" />
      )}
      <AlertTitle>Résultat de l'importation</AlertTitle>
      <AlertDescription>
        {success} membres importés avec succès.
        {errors > 0 && ` ${errors} erreurs rencontrées.`}
        <ImportLogs 
          logs={logs}
          showLogs={showLogs}
          toggleLogs={toggleLogs}
        />
      </AlertDescription>
    </Alert>
  );
};

export default ImportResults;
