
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { supabase } from '@/lib/supabase';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import MemberEditDialog from '@/components/members/MemberEditDialog';
import MemberDeleteDialog from '@/components/members/MemberDeleteDialog';
import { Pencil, Trash2 } from 'lucide-react';

const AdminMembers: React.FC = () => {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingMember, setEditingMember] = useState<any | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [deletingMember, setDeletingMember] = useState<any | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      
      setMembers(data || []);
    } catch (error) {
      console.error('Error fetching members:', error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible de charger les membres"
      });
    } finally {
      setLoading(false);
    }
  };

  const updateMemberRole = async (userId: string, newRole: string) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ role: newRole })
        .eq('id', userId);
      
      if (error) throw error;
      
      toast({
        title: "Rôle mis à jour",
        description: "Le rôle de l'utilisateur a été mis à jour avec succès"
      });
      
      // Refresh the list
      fetchMembers();
    } catch (error) {
      console.error('Error updating role:', error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible de mettre à jour le rôle"
      });
    }
  };

  const updateMemberStatus = async (userId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ status: newStatus })
        .eq('id', userId);
      
      if (error) throw error;
      
      toast({
        title: "Statut mis à jour",
        description: "Le statut de l'utilisateur a été mis à jour avec succès"
      });
      
      // Refresh the list
      fetchMembers();
    } catch (error) {
      console.error('Error updating status:', error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible de mettre à jour le statut"
      });
    }
  };

  const updateMember = async (id: string, memberData: any) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update(memberData)
        .eq('id', id);

      if (error) throw error;
      
      toast({
        title: "Membre mis à jour",
        description: "Les informations du membre ont été mises à jour avec succès"
      });
      
      // Refresh the list
      fetchMembers();
      
      return { success: true };
    } catch (error) {
      console.error('Error updating member:', error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible de mettre à jour le membre"
      });
      return { success: false, error };
    }
  };

  const deleteMember = async (id: string) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      toast({
        title: "Membre supprimé",
        description: "Le membre a été supprimé avec succès"
      });
      
      // Refresh the list
      fetchMembers();
      
      return { success: true };
    } catch (error) {
      console.error('Error deleting member:', error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible de supprimer le membre"
      });
      return { success: false, error };
    }
  };

  const handleEditMember = (member: any) => {
    setEditingMember(member);
    setIsEditDialogOpen(true);
  };

  const handleDeleteMember = (member: any) => {
    setDeletingMember(member);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (deletingMember) {
      await deleteMember(deletingMember.id);
      setIsDeleteDialogOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Gestion des membres</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Liste des membres</CardTitle>
          <CardDescription>Gérez les membres et leurs niveaux d'accès</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center p-4">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-breizhteam-orange"></div>
            </div>
          ) : (
            <div className="space-y-4">
              {members.map((member) => (
                <div key={member.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h3 className="font-medium">{member.full_name || 'Sans nom'}</h3>
                    <p className="text-sm text-muted-foreground">{member.company || "Aucune entreprise"}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Select 
                      defaultValue={member.status}
                      onValueChange={(value) => updateMemberStatus(member.id, value)}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="Statut" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">En attente</SelectItem>
                        <SelectItem value="active">Actif</SelectItem>
                        <SelectItem value="inactive">Inactif</SelectItem>
                      </SelectContent>
                    </Select>
                    
                    <Select 
                      defaultValue={member.role}
                      onValueChange={(value) => updateMemberRole(member.id, value)}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="Rôle" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="member">Membre</SelectItem>
                        <SelectItem value="host">Hôte</SelectItem>
                      </SelectContent>
                    </Select>
                    
                    <Badge variant={member.status === 'active' ? "default" : "secondary"}>
                      {member.status === 'active' ? 'Actif' : member.status === 'pending' ? 'En attente' : 'Inactif'}
                    </Badge>

                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => handleEditMember(member)} 
                      title="Modifier le membre"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => handleDeleteMember(member)} 
                      title="Supprimer le membre"
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
              
              {members.length === 0 && (
                <div className="text-center p-4 text-muted-foreground">
                  Aucun membre trouvé
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {editingMember && (
        <MemberEditDialog 
          member={editingMember}
          open={isEditDialogOpen}
          onOpenChange={setIsEditDialogOpen}
          onSave={updateMember}
        />
      )}
      
      {deletingMember && (
        <MemberDeleteDialog
          open={isDeleteDialogOpen}
          onOpenChange={setIsDeleteDialogOpen}
          onConfirm={handleConfirmDelete}
          memberName={deletingMember.full_name || "ce membre"}
        />
      )}
    </div>
  );
};

export default AdminMembers;
