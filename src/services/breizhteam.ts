import { baserowService } from './baserow'

export interface Participant {
  id: number
  email: string
  nom: string
  prenom: string
  entreprise: string
  domaineActivite: string
  sphereProfessionnelle: string
  type: 'Team' | 'Membre' | 'Hôte' | 'Visiteur'
  status: 'Actif' | 'Inactif' | 'Visiteur'
  adresse: string
  codePostal: string
  ville: string
  telephone: string
  whatsapp: string
  logo?: string
  photo?: string
  profilImg?: string
  qrCode?: string
  facebook?: string
  instagram?: string
  linkedin?: string
  siteWeb?: string
  slug?: string
  title?: string
  description?: string
  etiquettes?: string[]
  latitude?: string
  longitude?: string
  dateCreation: string
}

export interface Hote {
  id: number
  nom: string
  type: string
  description: string
  adresse: string
  ville: string
  latitude: string
  longitude: string
  telephone: string
  siteWeb: string
  status: 'Actif' | 'En Attente' | 'Inactif'
  logo?: string
  photos?: string[]
  evenements?: number[]
}

export interface RendezVousArmorique {
  id: number
  date: string
  status: 'Passé' | 'En route' | 'À venir'
  hote: Hote
  visuelRS?: string
  titre?: string
  textePartage?: string
  texteEvenementPasse?: string
  photosEvenement?: string[]
  lienInscriptionCourt?: string
  lienInscriptionLong?: string
  confirmations?: number[]
}

export interface Confirmation {
  id: number
  nomEvenement: string
  dateEvenement: string
  emailParticipant: string
  confirmation: 'Oui' | 'Non'
  statusConfirmation: 'Confirmé' | 'En attente'
  dateCreation: string
}

export interface Ressource {
  id: number
  nom: string
  type: string
  sousCategorie?: string
  proprietaire?: string
  evenements?: string[]
}

export interface ConfirmationFinanciere {
  id: number
  titre: string
  type: 'Entrée' | 'Sortie'
  status: 'À payer' | 'En route' | 'Payé' | 'Sans Coût'
  notes?: string
  categories: string[]
  valeur: number
  date: string
}

export interface SphereProfessionnelle {
  id: number
  nom: string
  description?: string
  couleur?: string
}

export interface DomaineActivite {
  id: number
  nom: string
  sphereProfessionnelle?: string
  participants?: number[]
}

class BreizhteamService {
  // Participants (Table 796)
  async getParticipants(): Promise<Participant[]> {
    try {
      const response = await baserowService.getRecords('796', {}, 1, 200)
      console.log('Raw Baserow response:', response)
      
      const participants = (response.results || response).map((item: any) => {
        console.log('Processing item:', item)
        return {
          id: item.id,
          email: item.field_7789 || '',
          entreprise: item.field_7793 || '',
          domaineActivite: item.field_7823?.[0]?.value || '',
          nom: item.field_7790 || '',
          prenom: item.field_7792 || '',
          type: item.field_7800?.value || 'Visiteur',
          status: item.field_7791?.value || 'Inactif',
          adresse: item.field_7801 || '',
          codePostal: item.field_7808?.value || '',
          ville: item.field_7804?.value || '',
          telephone: item.field_7794 || '',
          whatsapp: item.field_7813 || '',
          logo: item.field_7795?.[0]?.url,
          photo: item.field_7796?.[0]?.url,
          profilImg: item.field_7821?.[0]?.url,
          qrCode: item.field_7820?.[0]?.url,
          facebook: item.field_7805 || '',
          instagram: item.field_7806 || '',
          linkedin: item.field_7807 || '',
          siteWeb: item.field_7803 || '',
          slug: item.field_7816 || '',
          title: item.field_7817 || '',
          description: item.field_7818 || '',
          etiquettes: item.field_7819?.map((tag: any) => tag.value) || [],
          latitude: item.field_7809 || '',
          longitude: item.field_7810 || '',
          dateCreation: item.field_7798 || '',
          sphereProfessionnelle: item.field_7823?.[0]?.value || '' // Domain d'activité
        }
      })

      console.log('Processed participants:', participants)
      return participants
    } catch (error) {
      console.error('Error fetching participants:', error)
      return []
    }
  }

  // Create new participant
  async createParticipant(data: Partial<Participant>): Promise<Participant> {
    try {
      const baserowData: any = {
        field_7789: data.email || '', // E-mail
        field_7790: data.nom || '', // Nom
        field_7792: data.prenom || '', // Prénom
        field_7793: data.entreprise || '', // Entreprise
        field_7800: data.type || 'Visiteur', // Type (send string value directly)
        field_7791: data.status || 'Inactif', // Status (send string value directly)
        field_7794: data.telephone || '', // Téléphone
        field_7801: data.adresse || '', // Adresse
        field_7804: data.ville || '', // Ville
        field_7803: data.siteWeb || '', // Site Web
        field_7805: data.facebook || '', // Facebook
        field_7806: data.instagram || '', // Instagram
        field_7807: data.linkedin || '', // LinkedIn
        field_7813: data.whatsapp || '', // WhatsApp
        field_7816: data.slug || '', // Slug
        field_7817: data.title || '', // Title
        field_7818: data.description || '', // Description
        field_7823: data.domaineActivite || '', // Domaine d'activité
      }
      
      console.log('🔧 Create participant payload:', baserowData)
      const response = await baserowService.createRecord('796', baserowData)
      console.log('🔧 Create participant response:', response)
      return this.mapParticipantFromBaserow(response)
    } catch (error) {
      console.error('Error creating participant:', error)
      throw error
    }
  }

  // Helper method to map select field values to their IDs (if needed)
  private mapSelectValue(value: string, field: string): any {
    // For now, try sending the value directly 
    // If that fails, we'll need to map to specific option IDs
    const selectMappings = {
      // Type field mappings
      'Team': 'Team',
      'Membre': 'Membre', 
      'Hôte': 'Hôte',
      'Visiteur': 'Visiteur',
      // Status field mappings
      'Actif': 'Actif',
      'Inactif': 'Inactif'
    }
    
    return selectMappings[value as keyof typeof selectMappings] || value
  }

  // Update participant
  async updateParticipant(id: string | number, data: Partial<Participant>): Promise<Participant> {
    try {
      console.log('🔧 updateParticipant - Input data:', data)
      const baserowData: any = {}
      
      // Only send fields that are actually being updated
      if (data.email !== undefined) baserowData.field_7789 = data.email
      if (data.nom !== undefined) baserowData.field_7790 = data.nom
      if (data.prenom !== undefined) baserowData.field_7792 = data.prenom
      if (data.entreprise !== undefined) baserowData.field_7793 = data.entreprise
      
      // Map type - try sending string value first
      if (data.type !== undefined) {
        baserowData.field_7800 = this.mapSelectValue(data.type, 'type')
        console.log('🔧 Type mapping:', data.type, '-> field_7800:', baserowData.field_7800)
      }
      
      // Map status - try sending string value first  
      if (data.status !== undefined) {
        baserowData.field_7791 = this.mapSelectValue(data.status, 'status')
        console.log('🔧 Status mapping:', data.status, '-> field_7791:', baserowData.field_7791)
      }
      
      if (data.telephone !== undefined) baserowData.field_7794 = data.telephone
      if (data.adresse !== undefined) baserowData.field_7801 = data.adresse
      if (data.ville !== undefined) baserowData.field_7804 = data.ville
      if (data.siteWeb !== undefined) baserowData.field_7803 = data.siteWeb
      if (data.facebook !== undefined) baserowData.field_7805 = data.facebook
      if (data.instagram !== undefined) baserowData.field_7806 = data.instagram
      if (data.linkedin !== undefined) baserowData.field_7807 = data.linkedin
      if (data.whatsapp !== undefined) baserowData.field_7813 = data.whatsapp
      if (data.slug !== undefined) baserowData.field_7816 = data.slug
      if (data.title !== undefined) baserowData.field_7817 = data.title
      if (data.description !== undefined) baserowData.field_7818 = data.description
      if (data.domaineActivite !== undefined) baserowData.field_7823 = data.domaineActivite
      
      console.log('🔧 Baserow update payload:', baserowData)
      const response = await baserowService.updateRecord('796', id.toString(), baserowData)
      console.log('🔧 Baserow response:', response)
      return this.mapParticipantFromBaserow(response)
    } catch (error) {
      console.error('Error updating participant:', error)
      throw error
    }
  }

  // Delete participant
  async deleteParticipant(id: string | number): Promise<void> {
    try {
      await baserowService.deleteRecord('796', id.toString())
    } catch (error) {
      console.error('Error deleting participant:', error)
      throw error
    }
  }

  // Helper method to map Baserow data to Participant
  private mapParticipantFromBaserow(item: any): Participant {
    return {
      id: item.id,
      email: item.field_7789 || '',
      entreprise: item.field_7793 || '',
      domaineActivite: item.field_7823?.[0]?.value || '',
      nom: item.field_7790 || '',
      prenom: item.field_7792 || '',
      type: item.field_7800?.value || 'Visiteur',
      status: item.field_7791?.value || 'Inactif',
      adresse: item.field_7801 || '',
      codePostal: item.field_7808?.value || '',
      ville: item.field_7804?.value || '',
      telephone: item.field_7794 || '',
      whatsapp: item.field_7813 || '',
      logo: item.field_7795?.[0]?.url,
      photo: item.field_7796?.[0]?.url,
      profilImg: item.field_7821?.[0]?.url,
      qrCode: item.field_7820?.[0]?.url,
      facebook: item.field_7805 || '',
      instagram: item.field_7806 || '',
      linkedin: item.field_7807 || '',
      siteWeb: item.field_7803 || '',
      slug: item.field_7816 || '',
      title: item.field_7817 || '',
      description: item.field_7818 || '',
      etiquettes: item.field_7819?.map((tag: any) => tag.value) || [],
      latitude: item.field_7809 || '',
      longitude: item.field_7810 || '',
      dateCreation: item.field_7798 || '',
      sphereProfessionnelle: ''
    }
  }

  // Hôtes/Lieux (Table 797)
  async getHotes(): Promise<Hote[]> {
    try {
      const response = await baserowService.getRecords('797', {}, 1, 100)
      console.log('Raw Baserow hotes response:', response)
      
      return (response.results || response).map((item: any) => {
        console.log('Processing hote item:', item)
        return {
          id: item.id,
          nom: item.field_7824 || '', // Nom de l'établissement
          type: item.field_7839?.[0]?.value || '', // Type (restaurant, etc.)
          description: item.field_7827 || '', // Description
          adresse: item.field_7825 || '', // Adresse
          ville: item.field_7833?.value || '', // Ville
          latitude: item.field_7841 || '', // Latitude
          longitude: item.field_7842 || '', // Longitude
          telephone: item.field_7828 || '', // Téléphone
          siteWeb: item.field_7829 || '', // Site web
          status: item.field_7826?.value || 'En Attente', // Status
          logo: item.field_7834?.[0]?.url, // Logo
          photos: item.field_7843?.map((photo: any) => photo.url) || [], // Photos
          evenements: []
        }
      })
    } catch (error) {
      console.error('Error fetching hotes:', error)
      return []
    }
  }

  // Rendez-vous d'Armorique (Table 798)
  async getRendezVousArmorique(): Promise<RendezVousArmorique[]> {
    try {
      const response = await baserowService.getRecords('798', {}, 1, 100)
      return (response.results || response).map((item: any) => ({
        id: item.id,
        date: item.field_7836 || '', // Date principale
        status: item.field_7837?.value || 'À venir',
        hote: item.field_7838 || null, // Relation vers table 797
        visuelRS: item.field_7839?.[0]?.url,
        titre: item.field_7840 || '',
        textePartage: item.field_7841 || '',
        texteEvenementPasse: item.field_7842 || '',
        photosEvenement: item.field_7843?.map((photo: any) => photo.url) || [],
        lienInscriptionCourt: item.field_7844 || '',
        lienInscriptionLong: item.field_7845 || ''
      }))
    } catch (error) {
      console.error('Error fetching rendez-vous:', error)
      return []
    }
  }

  // Confirmations (Table 799)
  async getConfirmations(): Promise<Confirmation[]> {
    try {
      const response = await baserowService.getRecords('799', {}, 1, 100)
      return (response.results || response).map((item: any) => ({
        id: item.id,
        nomEvenement: item.field_7846 || '', // Name
        dateEvenement: item.field_7847 || '',
        emailParticipant: item.field_7848 || '',
        confirmation: item.field_7849?.value || 'Non',
        statusConfirmation: item.field_7850?.value || 'En attente',
        dateCreation: item.field_7851 || ''
      }))
    } catch (error) {
      console.error('Error fetching confirmations:', error)
      return []
    }
  }

  // Ressources (Table 800)
  async getRessources(): Promise<Ressource[]> {
    try {
      const response = await baserowService.getRecords('800', {}, 1, 100)
      return (response.results || response).map((item: any) => ({
        id: item.id,
        nom: item.field_7852 || '', // Name
        type: item.field_7853 || '',
        sousCategorie: item.field_7854 || '',
        proprietaire: item.field_7855 || '',
        evenements: item.field_7856 || []
      }))
    } catch (error) {
      console.error('Error fetching ressources:', error)
      return []
    }
  }

  // Confirmations Financières (Table 801)
  async getConfirmationsFinancieres(): Promise<ConfirmationFinanciere[]> {
    try {
      const response = await baserowService.getRecords('801', {}, 1, 100)
      return (response.results || response).map((item: any) => ({
        id: item.id,
        titre: item.field_7857 || '', // Titre
        type: item.field_7858?.value || 'Entrée',
        status: item.field_7859?.value || 'À payer',
        notes: item.field_7860 || '',
        categories: item.field_7861?.map((cat: any) => cat.value) || [],
        valeur: item.field_7862 || 0,
        date: item.field_7863 || ''
      }))
    } catch (error) {
      console.error('Error fetching confirmations financieres:', error)
      return []
    }
  }

  // Sphères Professionnelles (Table 802)
  async getSpheresProfessionnelles(): Promise<SphereProfessionnelle[]> {
    try {
      const response = await baserowService.getRecords('802', {}, 1, 100)
      return (response.results || response).map((item: any) => ({
        id: item.id,
        nom: item.field_7864 || '', // Nom de la sphère
        description: item.field_7865 || '',
        couleur: item.field_7866 || ''
      }))
    } catch (error) {
      console.error('Error fetching spheres professionnelles:', error)
      return []
    }
  }

  // Domaines d'Activité (Table 803)
  async getDomainesActivite(): Promise<DomaineActivite[]> {
    try {
      const response = await baserowService.getRecords('803', {}, 1, 100)
      return (response.results || response).map((item: any) => ({
        id: item.id,
        nom: item.field_7867 || '', // Nom du domaine
        sphereProfessionnelle: item.field_7868?.value || '',
        participants: item.field_7869 || []
      }))
    } catch (error) {
      console.error('Error fetching domaines activite:', error)
      return []
    }
  }

  // Statistiques générales
  async getStatistiques() {
    try {
      const [participants, hotes, evenements, confirmations, finances] = await Promise.all([
        this.getParticipants(),
        this.getHotes(),
        this.getRendezVousArmorique(),
        this.getConfirmations(),
        this.getConfirmationsFinancieres()
      ])

      const participantsActifs = participants.filter(p => p.status === 'Actif').length
      const teamMembers = participants.filter(p => p.type === 'Team').length
      const evenementsAvenir = evenements.filter(e => e.status === 'À venir').length
      const totalParticipations = confirmations.filter(c => c.confirmation === 'Oui').length
      
      const revenusConfirmes = finances
        .filter(f => f.type === 'Entrée' && f.status === 'Payé')
        .reduce((sum, f) => sum + f.valeur, 0)

      const depensesEnAttente = finances
        .filter(f => f.type === 'Sortie' && (f.status === 'À payer' || f.status === 'En route'))
        .length

      return {
        participantsActifs,
        teamMembers,
        totalParticipants: participants.length,
        newMembersThisMonth: 3, // À calculer selon les dates
        evenementsAvenir,
        totalEvenements: evenements.length,
        hotesActifs: hotes.filter(h => h.status === 'Actif').length,
        totalHotes: hotes.length,
        totalParticipations,
        revenusConfirmes,
        depensesEnAttente,
        tauxConfirmation: Math.round((totalParticipations / Math.max(confirmations.length, 1)) * 100)
      }
    } catch (error) {
      console.error('Error fetching statistics:', error)
      return {
        participantsActifs: 0,
        teamMembers: 0,
        totalParticipants: 0,
        newMembersThisMonth: 0,
        evenementsAvenir: 0,
        totalEvenements: 0,
        hotesActifs: 0,
        totalHotes: 0,
        totalParticipations: 0,
        revenusConfirmes: 0,
        depensesEnAttente: 0,
        tauxConfirmation: 0
      }
    }
  }
}

export const breizhteamService = new BreizhteamService()