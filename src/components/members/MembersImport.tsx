
import React from 'react';
import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';
import { useImport } from '@/hooks/useImport';
import FileUploadInput from './import/FileUploadInput';
import ImportProgress from './import/ImportProgress';
import ImportResults from './import/ImportResults';
import ErrorAlert from './import/ErrorAlert';

interface MembersImportProps {
  onImportComplete: () => void;
}

const MembersImport: React.FC<MembersImportProps> = ({ onImportComplete }) => {
  const [
    { file, importing, progress, results, error, showLogs },
    { handleFileChange, toggleLogs, handleImport, fileInputRef }
  ] = useImport(onImportComplete);

  return (
    <div className="space-y-4">
      <FileUploadInput 
        ref={fileInputRef}
        onChange={handleFileChange}
      />

      <ErrorAlert error={error} />
      
      <ImportProgress 
        importing={importing} 
        progress={progress} 
      />
      
      <ImportResults 
        success={results.success}
        errors={results.errors}
        logs={results.logs}
        showLogs={showLogs}
        toggleLogs={toggleLogs}
        importing={importing}
      />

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
