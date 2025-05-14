
import React from 'react';
import { Progress } from '@/components/ui/progress';

interface ImportProgressProps {
  progress: number;
  importing: boolean;
}

const ImportProgress: React.FC<ImportProgressProps> = ({ progress, importing }) => {
  if (!importing) return null;

  return (
    <div className="space-y-2">
      <Progress value={progress} />
      <p className="text-sm text-muted-foreground">
        Importation en cours... {progress}%
      </p>
    </div>
  );
};

export default ImportProgress;
