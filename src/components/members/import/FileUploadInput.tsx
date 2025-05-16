
import React, { forwardRef } from 'react';
import { Info } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface FileUploadInputProps {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const FileUploadInput = forwardRef<HTMLInputElement, FileUploadInputProps>(
  ({ onChange }, ref) => {
    return (
      <div className="flex flex-col space-y-2">
        <label htmlFor="csv-file" className="text-sm font-medium">
          Fichier CSV
        </label>
        <input
          ref={ref}
          id="csv-file"
          type="file"
          accept=".csv"
          onChange={onChange}
          className="file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-primary file:text-white hover:file:bg-primary/90 cursor-pointer"
        />
        <p className="text-sm text-muted-foreground">
          Importez votre fichier CSV d'Airtable pour mettre à jour les membres.
        </p>
        <Alert>
          <Info className="h-4 w-4" />
          <AlertTitle>Format attendu</AlertTitle>
          <AlertDescription>
            <p>Le fichier CSV devrait contenir les colonnes d'Airtable telles que E-mail, Nom, Prénom, Entreprise, etc.</p>
            <p className="mt-2 text-amber-600">Attention: Les données provenant directement d'Airtable peuvent contenir des données incorrectes. Pour une importation optimale:</p>
            <ul className="list-disc pl-5 mt-1 space-y-1 text-amber-600">
              <li>Utilisez l'option d'exportation CSV d'Airtable</li>
              <li>Si vous rencontrez des erreurs, vérifiez le formatage du fichier</li>
              <li>Assurez-vous que les e-mails sont uniques</li>
            </ul>
          </AlertDescription>
        </Alert>
      </div>
    );
  }
);

FileUploadInput.displayName = 'FileUploadInput';

export default FileUploadInput;
