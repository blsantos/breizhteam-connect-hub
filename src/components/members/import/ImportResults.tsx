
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
  // Ne pas afficher si pas de résultats ou si importation en cours
  if ((success === 0 && errors === 0) || importing) {
    return null;
  }

  const getVariant = (): "default" | "destructive" | "warning" => {
    if (errors > 0 && success === 0) return "destructive";
    if (errors > 0 && success > 0) return "warning";
    return "default";
  };

  const getIcon = () => {
    if (errors > 0 && success === 0) return <AlertTriangle className="h-4 w-4" />;
    if (errors > 0 && success > 0) return <Info className="h-4 w-4" />;
    return <CheckCircle className="h-4 w-4" />;
  };

  const getTitle = () => {
    if (errors > 0 && success === 0) return "Échec de l'importation";
    if (errors > 0 && success > 0) return "Importation partielle";
    return "Importation réussie";
  };

  return (
    <Alert variant={getVariant()}>
      {getIcon()}
      <AlertTitle>{getTitle()}</AlertTitle>
      <AlertDescription className="space-y-2">
        <div>
          {success > 0 && (
            <p className="text-green-600 font-medium">
              ✓ {success} membre{success > 1 ? 's' : ''} importé{success > 1 ? 's' : ''} avec succès
            </p>
          )}
          {errors > 0 && (
            <p className="text-red-600 font-medium">
              ✗ {errors} erreur{errors > 1 ? 's' : ''} rencontrée{errors > 1 ? 's' : ''}
            </p>
          )}
        </div>
        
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
