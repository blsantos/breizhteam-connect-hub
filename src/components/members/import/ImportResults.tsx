
import React from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle, CheckCircle, Info } from 'lucide-react';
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

  const getVariant = () => {
    if (errors > 0 && success === 0) return "destructive";
    if (errors > 0 && success > 0) return "warning";
    return "default";
  };

  const getIcon = () => {
    if (errors > 0 && success === 0) return <AlertTriangle className="h-4 w-4" />;
    if (errors > 0 && success > 0) return <Info className="h-4 w-4" />;
    return <CheckCircle className="h-4 w-4" />;
  };

  return (
    <Alert variant={getVariant()}>
      {getIcon()}
      <AlertTitle>Résultat de l'importation</AlertTitle>
      <AlertDescription className="space-y-2">
        <p>
          {success} membres importés avec succès.
          {errors > 0 && ` ${errors} erreurs rencontrées.`}
        </p>
        {logs.length > 0 && (
          <ImportLogs 
            logs={logs}
            showLogs={showLogs}
            toggleLogs={toggleLogs}
          />
        )}
      </AlertDescription>
    </Alert>
  );
};

export default ImportResults;
