
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface ImportLogsProps {
  logs: string[];
  showLogs: boolean;
  toggleLogs: () => void;
}

const ImportLogs: React.FC<ImportLogsProps> = ({ logs, showLogs, toggleLogs }) => {
  if (logs.length === 0) return null;

  return (
    <>
      <Button 
        variant="link" 
        onClick={toggleLogs} 
        className="p-0 h-auto font-normal"
      >
        {showLogs ? "Masquer les logs" : "Afficher les logs"}
      </Button>

      {showLogs && (
        <Card className="mt-4">
          <CardContent className="pt-4">
            <div className="max-h-60 overflow-y-auto text-xs font-mono p-2 bg-muted rounded-md">
              {logs.map((log, index) => (
                <div key={index} className={`py-0.5 ${log.includes('Erreur') ? 'text-red-500' : log.includes('Attention') ? 'text-amber-500' : ''}`}>
                  {log}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
};

export default ImportLogs;
