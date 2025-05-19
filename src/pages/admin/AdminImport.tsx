
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import MembersImport from '@/components/members/MembersImport';
import { useAdminMembersData } from '@/hooks/useAdminMembersData';

const AdminImport: React.FC = () => {
  const { fetchMembers } = useAdminMembersData();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Importation de Membres</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Importation CSV</CardTitle>
          <CardDescription>
            Importez des membres depuis un fichier CSV Airtable
          </CardDescription>
        </CardHeader>
        <CardContent>
          <MembersImport onImportComplete={fetchMembers} />
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminImport;
