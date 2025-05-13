
import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

// Import icons
import { Calendar, Send, Upload, Globe, Users, Mail, PanelRight, FileText, Youtube, Folder } from 'lucide-react';

const BreizhteamAIPage = () => {
  const [messages, setMessages] = useState<any[]>([
    {
      role: 'bot',
      content: "Bonjour ! Je suis l'assistant Breizhteam IA, spécialisé dans l'organisation d'événements et le réseautage professionnel en Bretagne. Comment puis-je vous aider aujourd'hui ?",
      timestamp: new Date()
    }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }

    if (!userInput.trim()) return;

    // Add user message
    const userMessage = {
      role: 'user',
      content: userInput,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setUserInput('');
    setIsLoading(true);

    // Simulate AI response after a delay
    setTimeout(() => {
      let botResponse;
      if (userInput.toLowerCase().includes('événement')) {
        botResponse = {
          role: 'bot',
          content: "Pour organiser un événement réussi, je vous conseille de définir d'abord votre public cible et vos objectifs. Ensuite, choisissez un lieu adapté parmi nos hôtes partenaires. Voulez-vous que je vous aide à sélectionner un lieu en fonction de vos critères ?",
          timestamp: new Date()
        };
      } else if (userInput.toLowerCase().includes('contact') || userInput.toLowerCase().includes('membre')) {
        botResponse = {
          role: 'bot',
          content: "Pour développer votre réseau de contacts, je vous suggère de participer régulièrement à nos événements de networking. Voulez-vous que je vous montre les prochains événements à venir où vous pourriez rencontrer de nouveaux membres ?",
          timestamp: new Date()
        };
      } else {
        botResponse = {
          role: 'bot',
          content: "Merci pour votre message. En tant qu'assistant spécialisé dans le réseautage en Bretagne, je peux vous aider à organiser des événements, développer votre réseau professionnel, optimiser vos stratégies de networking ou trouver des partenaires locaux. N'hésitez pas à me préciser comment je peux vous être utile.",
          timestamp: new Date()
        };
      }

      setMessages(prev => [...prev, botResponse]);
      setIsLoading(false);
      scrollToBottom();
    }, 1500);
  };

  const handleFileSelect = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      toast.success(`Fichier ${file.name} téléchargé avec succès`);
      
      // Add a system message about the uploaded file
      const systemMessage = {
        role: 'system',
        content: `Fichier téléchargé: "${file.name}" (${Math.round(file.size / 1024)} KB)`,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, systemMessage]);
      scrollToBottom();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* AI Chat Interface */}
        <div className="lg:w-2/3">
          <div className="border rounded-lg shadow-sm overflow-hidden bg-white flex flex-col h-[700px]">
            {/* Chat header */}
            <div className="p-4 border-b flex items-center justify-between bg-breizhteam-orange text-white">
              <div className="flex items-center">
                <Avatar className="h-10 w-10 mr-3 border-2 border-white">
                  <AvatarImage src="/favicon.ico" />
                  <AvatarFallback>AI</AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="font-bold">Breizhteam AI</h2>
                  <p className="text-xs opacity-90">Assistant spécialisé en réseautage breton</p>
                </div>
              </div>
              <Badge variant="secondary" className="bg-white/20">En ligne</Badge>
            </div>
            
            {/* Chat messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((message, index) => (
                <div 
                  key={index} 
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`
                      max-w-[80%] rounded-lg p-3 
                      ${message.role === 'user' 
                        ? 'bg-breizhteam-orange text-white ml-4' 
                        : message.role === 'system' 
                          ? 'bg-gray-200 text-gray-800' 
                          : 'bg-white border border-gray-200 mr-4'
                      }
                    `}
                  >
                    {message.role !== 'user' && message.role !== 'system' && (
                      <Avatar className="h-8 w-8 mb-2">
                        <AvatarImage src="/favicon.ico" />
                        <AvatarFallback>AI</AvatarFallback>
                      </Avatar>
                    )}
                    <div className="space-y-1">
                      <p className="text-sm">{message.content}</p>
                      <p className="text-xs opacity-70 text-right">{formatTime(message.timestamp)}</p>
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-gray-200 rounded-lg p-3 max-w-[80%] mr-4">
                    <Avatar className="h-8 w-8 mb-2">
                      <AvatarImage src="/favicon.ico" />
                      <AvatarFallback>AI</AvatarFallback>
                    </Avatar>
                    <div className="flex space-x-2 items-center h-6">
                      <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                      <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                      <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce"></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            
            {/* Chat input */}
            <form onSubmit={handleSendMessage} className="p-4 border-t flex gap-2">
              <Button 
                type="button" 
                variant="outline" 
                size="icon" 
                onClick={handleFileSelect}
                className="shrink-0"
              >
                <Upload className="h-4 w-4" />
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileUpload} 
                  className="hidden" 
                  accept=".pdf,.doc,.docx,.txt,.csv" 
                />
              </Button>
              <Input 
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Posez votre question..."
                className="flex-1"
                disabled={isLoading}
              />
              <Button type="submit" disabled={!userInput.trim() || isLoading} className="shrink-0">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
        
        {/* AI Features Sidebar */}
        <div className="lg:w-1/3">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Breizhteam AI</CardTitle>
              <CardDescription>
                Assistant IA spécialisé dans le réseautage en Bretagne
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <h3 className="font-semibold text-lg">Fonctionnalités</h3>
                <div className="grid grid-cols-1 gap-3">
                  <div className="flex items-start space-x-3 p-3 border rounded-lg">
                    <Calendar className="h-5 w-5 text-breizhteam-orange shrink-0" />
                    <div>
                      <p className="font-medium">Organiser l'Événement</p>
                      <p className="text-sm text-muted-foreground">L'IA vous aide à planifier et organiser des événements de réseautage efficaces.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-3 border rounded-lg">
                    <Users className="h-5 w-5 text-breizhteam-orange shrink-0" />
                    <div>
                      <p className="font-medium">Créer des Contacts</p>
                      <p className="text-sm text-muted-foreground">Découvrez des opportunités de connexion avec d'autres membres du réseau.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-3 border rounded-lg">
                    <Globe className="h-5 w-5 text-breizhteam-orange shrink-0" />
                    <div>
                      <p className="font-medium">Animer les Réseaux</p>
                      <p className="text-sm text-muted-foreground">Conseils pour une présence optimale sur les réseaux sociaux professionnels.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-3 border rounded-lg">
                    <PanelRight className="h-5 w-5 text-breizhteam-orange shrink-0" />
                    <div>
                      <p className="font-medium">Développer la Stratégie</p>
                      <p className="text-sm text-muted-foreground">Élaborez une stratégie de networking adaptée à vos objectifs.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-3 border rounded-lg">
                    <Mail className="h-5 w-5 text-breizhteam-orange shrink-0" />
                    <div>
                      <p className="font-medium">Envoyer des Invitations</p>
                      <p className="text-sm text-muted-foreground">Création de messages personnalisés pour vos invitations.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h3 className="font-semibold text-lg">Entraînez votre IA avec vos propres données</h3>
                <Tabs defaultValue="docs">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="docs">Documents</TabsTrigger>
                    <TabsTrigger value="web">Web</TabsTrigger>
                    <TabsTrigger value="videos">Vidéos</TabsTrigger>
                  </TabsList>
                  <TabsContent value="docs">
                    <Card>
                      <CardContent className="pt-6 space-y-4">
                        <div className="border-2 border-dashed rounded-md p-4 text-center cursor-pointer hover:bg-gray-50" onClick={handleFileSelect}>
                          <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                          <p className="font-medium">Télécharger des fichiers</p>
                          <p className="text-xs text-muted-foreground mt-1">PDF, Word, CSV, etc.</p>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <FileText className="h-4 w-4 text-blue-500" />
                            <span className="text-sm">Rapports_2024.pdf</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <FileText className="h-4 w-4 text-green-500" />
                            <span className="text-sm">Liste_membres.xlsx</span>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button className="w-full">Importer plus de documents</Button>
                      </CardFooter>
                    </Card>
                  </TabsContent>
                  <TabsContent value="web">
                    <Card>
                      <CardContent className="pt-6 space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="webpage">URL de la page web</Label>
                          <div className="flex items-center space-x-2">
                            <Input id="webpage" placeholder="https://..." />
                            <Button variant="outline">Ajouter</Button>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Globe className="h-4 w-4 text-blue-500" />
                            <span className="text-sm">breizhteam.fr/evenements</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Globe className="h-4 w-4 text-blue-500" />
                            <span className="text-sm">blog.breizhteam.fr</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  <TabsContent value="videos">
                    <Card>
                      <CardContent className="pt-6 space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="video">URL YouTube</Label>
                          <div className="flex items-center space-x-2">
                            <Input id="video" placeholder="https://youtube.com/..." />
                            <Button variant="outline">Ajouter</Button>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Youtube className="h-4 w-4 text-red-500" />
                            <span className="text-sm">Présentation Breizhteam 2025</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Folder className="h-4 w-4 text-yellow-500" />
                            <span className="text-sm">Drive: Vidéos explicatives</span>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter className="flex justify-between">
                        <Button variant="outline">Google Drive</Button>
                        <Button variant="outline">Dropbox</Button>
                      </CardFooter>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col space-y-2">
              <p className="text-xs text-muted-foreground text-center">
                Breizhteam AI utilise votre historique de conversation pour améliorer ses réponses.
                <br />
                <a href="#" className="underline">Gérer les paramètres de confidentialité</a>
              </p>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BreizhteamAIPage;
