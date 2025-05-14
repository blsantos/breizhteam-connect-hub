
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Eye, Edit, Trash2, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminHosts: React.FC = () => {
  const [hosts, setHosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    fetchHosts();
  }, []);

  const fetchHosts = async () => {
    try {
      setLoading(true);
      
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('role', 'host');
      
      if (error) throw error;
      
      setHosts(data || []);
    } catch (error) {
      console.error('Error fetching hosts:', error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Impossible de charger les hôtes"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Gestion des hôtes</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Liste des hôtes partenaires</CardTitle>
          <CardDescription>Gérez les établissements partenaires qui accueillent les événements</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center p-4">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-breizhteam-orange"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {hosts.map((host) => (
                <Card key={host.id} className="overflow-hidden">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg">{host.full_name || host.company || 'Sans nom'}</CardTitle>
                    </div>
                    {host.address && (
                      <div className="flex items-center text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>{host.address}</span>
                      </div>
                    )}
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-sm mb-4 line-clamp-3">{host.bio || 'Aucune description'}</p>
                    <div className="flex flex-wrap gap-2">
                      <Button size="sm" variant="outline" onClick={() => navigate(`/hosts/${host.id}`)}>
                        <Eye className="h-4 w-4 mr-1" />
                        Voir
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => navigate(`/admin/hosts/edit/${host.id}`)}>
                        <Edit className="h-4 w-4 mr-1" />
                        Modifier
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              {hosts.length === 0 && (
                <div className="col-span-full text-center p-4 text-muted-foreground">
                  Aucun hôte trouvé
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminHosts;
