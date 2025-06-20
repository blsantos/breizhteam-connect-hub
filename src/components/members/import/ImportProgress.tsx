
import React from 'react';
import { Progress } from '@/components/ui/progress';
import { Loader2 } from 'lucide-react';

interface ImportProgressProps {
  importing: boolean;
  progress: number;
}

const ImportProgress: React.FC<ImportProgressProps> = ({ importing, progress }) => {
  if (!importing) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span className="text-sm font-medium">
          Importation en cours... {progress}%
        </span>
      </div>
      <Progress value={progress} className="w-full" />
      <p className="text-xs text-muted-foreground">
        Veuillez patienter pendant le traitement du fichier CSV.
      </p>
    </div>
  );
};

export default ImportProgress;
