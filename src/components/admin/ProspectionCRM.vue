<template>
  <div class="space-y-6">
    <!-- Header + Stats -->
    <div class="flex items-center justify-between">
      <div>
        <h3 class="text-lg font-semibold text-gray-900">CRM Prospection Creavisuel</h3>
        <p class="text-sm text-gray-500 mt-0.5">Beauté & Restauration · Saint-Malo & Dinan</p>
      </div>
      <button
        @click="showAddModal = true"
        class="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-lg transition"
      >
        <PlusIcon class="h-4 w-4" />
        Ajouter prospect
      </button>
    </div>

    <!-- KPIs -->
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
      <div v-for="stat in kpis" :key="stat.label" class="bg-white rounded-xl border border-gray-200 p-4">
        <p class="text-xs text-gray-500 font-medium uppercase tracking-wide">{{ stat.label }}</p>
        <p class="text-2xl font-bold mt-1" :class="stat.color">{{ stat.value }}</p>
      </div>
    </div>

    <!-- Filtres -->
    <div class="flex flex-wrap gap-3 items-center">
      <div class="relative">
        <MagnifyingGlassIcon class="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <input
          v-model="search"
          placeholder="Rechercher..."
          class="pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        />
      </div>
      <select v-model="filterNiche" class="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500">
        <option value="">Toutes niches</option>
        <option value="beaute">Beauté</option>
        <option value="resto">Restauration</option>
      </select>
      <select v-model="filterStatut" class="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500">
        <option value="">Tous statuts</option>
        <option v-for="s in statuts" :key="s.id" :value="s.id">{{ s.label }}</option>
      </select>
      <select v-model="filterPriorite" class="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500">
        <option value="">Toutes priorités</option>
        <option value="3">⭐⭐⭐ Haute</option>
        <option value="2">⭐⭐ Moyenne</option>
        <option value="1">⭐ Basse</option>
      </select>
      <button @click="resetFiltres" class="text-sm text-gray-500 hover:text-gray-700 underline">
        Réinitialiser
      </button>
    </div>

    <!-- Table -->
    <div class="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Établissement</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Type / Ville</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Priorité</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Statut</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Contact</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr
              v-for="p in prospectsFiltres"
              :key="p.id"
              class="hover:bg-gray-50 transition"
            >
              <td class="px-4 py-3">
                <div class="flex items-center gap-3">
                  <div :class="['w-2 h-8 rounded-full flex-shrink-0', p.niche === 'beaute' ? 'bg-pink-400' : 'bg-orange-400']"></div>
                  <div>
                    <p class="text-sm font-medium text-gray-900">{{ p.nom }}</p>
                    <p v-if="p.badge" class="text-xs text-amber-600 font-medium">{{ p.badge }}</p>
                  </div>
                </div>
              </td>
              <td class="px-4 py-3">
                <p class="text-sm text-gray-700">{{ p.type }}</p>
                <p class="text-xs text-gray-400">{{ p.ville }}</p>
              </td>
              <td class="px-4 py-3">
                <span class="text-sm">{{ '⭐'.repeat(p.priorite) }}</span>
              </td>
              <td class="px-4 py-3">
                <select
                  :value="p.statut"
                  @change="updateStatut(p.id, ($event.target as HTMLSelectElement).value)"
                  :class="['text-xs font-medium px-2 py-1 rounded-full border-0 cursor-pointer', statutClasses[p.statut] || 'bg-gray-100 text-gray-700']"
                >
                  <option v-for="s in statuts" :key="s.id" :value="s.id">{{ s.label }}</option>
                </select>
              </td>
              <td class="px-4 py-3">
                <div class="flex gap-2">
                  <a v-if="p.instagram" :href="p.instagram" target="_blank" title="Instagram" class="text-pink-500 hover:text-pink-700">
                    <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                  </a>
                  <a v-if="p.facebook" :href="p.facebook" target="_blank" title="Facebook" class="text-blue-600 hover:text-blue-800">
                    <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  </a>
                  <a v-if="p.telephone" :href="`tel:${p.telephone}`" title="Téléphone" class="text-green-600 hover:text-green-800">
                    <PhoneIcon class="h-4 w-4" />
                  </a>
                  <a v-if="p.site" :href="p.site" target="_blank" title="Site web" class="text-gray-500 hover:text-gray-700">
                    <GlobeAltIcon class="h-4 w-4" />
                  </a>
                </div>
              </td>
              <td class="px-4 py-3">
                <div class="flex gap-1">
                  <button
                    @click="ouvrirScript(p)"
                    class="text-xs px-2 py-1 bg-primary-50 text-primary-700 hover:bg-primary-100 rounded font-medium transition"
                    title="Générer le script"
                  >
                    Script
                  </button>
                  <button
                    @click="ouvrirNotes(p)"
                    class="text-xs px-2 py-1 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded font-medium transition"
                    title="Notes"
                  >
                    Notes
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-if="prospectsFiltres.length === 0" class="text-center py-12 text-gray-400">
          Aucun prospect ne correspond aux filtres
        </div>
      </div>
    </div>

    <!-- Modal Script -->
    <div v-if="showScriptModal && prospectActif" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="showScriptModal = false"></div>
      <div class="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <div>
            <h3 class="font-semibold text-gray-900">Script — {{ prospectActif.nom }}</h3>
            <p class="text-xs text-gray-500">{{ prospectActif.ville }} · {{ prospectActif.type }}</p>
          </div>
          <button @click="showScriptModal = false" class="text-gray-400 hover:text-gray-600">
            <XMarkIcon class="h-5 w-5" />
          </button>
        </div>

        <div class="p-6 space-y-4">
          <!-- Canal -->
          <div>
            <label class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Canal</label>
            <div class="flex gap-2 flex-wrap">
              <button
                v-for="c in canaux"
                :key="c.id"
                @click="canalActif = c.id"
                :class="['px-3 py-1.5 text-sm rounded-lg font-medium transition', canalActif === c.id ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200']"
              >
                {{ c.label }}
              </button>
            </div>
          </div>

          <!-- Type de message -->
          <div>
            <label class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Message</label>
            <div class="flex gap-2">
              <button
                v-for="t in typesMessage"
                :key="t.id"
                @click="typeMessageActif = t.id"
                :class="['px-3 py-1.5 text-sm rounded-lg font-medium transition', typeMessageActif === t.id ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200']"
              >
                {{ t.label }}
              </button>
            </div>
          </div>

          <!-- Variables -->
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="text-xs text-gray-500 mb-1 block">Votre prénom</label>
              <input v-model="vars.votrePrenom" class="w-full text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500" placeholder="Bruno" />
            </div>
            <div>
              <label class="text-xs text-gray-500 mb-1 block">Prénom contact</label>
              <input v-model="vars.prenomContact" class="w-full text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500" :placeholder="'Gérant ' + prospectActif.nom" />
            </div>
            <div>
              <label class="text-xs text-gray-500 mb-1 block">Client existant (même niche)</label>
              <input v-model="vars.clientExistant" class="w-full text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500" :placeholder="prospectActif.niche === 'beaute' ? 'Salon existant' : 'Restaurant existant'" />
            </div>
            <div>
              <label class="text-xs text-gray-500 mb-1 block">Ville client existant</label>
              <input v-model="vars.villeClient" class="w-full text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500" placeholder="Saint-Malo" />
            </div>
          </div>

          <!-- Message généré -->
          <div>
            <div class="flex items-center justify-between mb-2">
              <label class="text-xs font-semibold text-gray-500 uppercase tracking-wide">Message généré</label>
              <button
                @click="copierMessage"
                class="flex items-center gap-1 text-xs text-primary-600 hover:text-primary-800 font-medium"
              >
                <ClipboardDocumentIcon class="h-4 w-4" />
                {{ copie ? 'Copié !' : 'Copier' }}
              </button>
            </div>
            <textarea
              :value="messageGenere"
              readonly
              rows="14"
              class="w-full text-sm border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 font-mono resize-none focus:ring-2 focus:ring-primary-500"
            ></textarea>
          </div>

          <!-- Séquence -->
          <div class="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <p class="text-xs font-semibold text-blue-800 uppercase tracking-wide mb-2">Séquence recommandée</p>
            <div class="space-y-1 text-sm text-blue-700">
              <p>• <strong>J0 :</strong> 1er message via Instagram ou Facebook</p>
              <p>• <strong>J+5 :</strong> Relance 1 (même canal)</p>
              <p>• <strong>J+7 :</strong> Email si pas de réponse</p>
              <p>• <strong>J+12 :</strong> Relance finale courte</p>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex gap-3 pt-2">
            <button
              @click="updateStatutEtFermer('contact_envoye')"
              class="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-xl transition"
            >
              Marquer "Contact envoyé"
            </button>
            <button
              @click="showScriptModal = false"
              class="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-xl transition"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Notes -->
    <div v-if="showNotesModal && prospectActif" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="sauvegarderNotes"></div>
      <div class="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg">
        <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h3 class="font-semibold text-gray-900">Notes — {{ prospectActif.nom }}</h3>
          <button @click="sauvegarderNotes" class="text-gray-400 hover:text-gray-600">
            <XMarkIcon class="h-5 w-5" />
          </button>
        </div>
        <div class="p-6 space-y-4">
          <!-- Angle personnalisé -->
          <div class="bg-amber-50 border border-amber-200 rounded-xl p-3">
            <p class="text-xs font-semibold text-amber-700 uppercase tracking-wide mb-1">Angle d'accroche suggéré</p>
            <p class="text-sm text-amber-800 italic">{{ prospectActif.angle }}</p>
          </div>
          <!-- Infos prospect -->
          <div v-if="prospectActif.adresse || prospectActif.telephone" class="text-sm text-gray-600 space-y-1">
            <p v-if="prospectActif.adresse"><span class="font-medium">Adresse :</span> {{ prospectActif.adresse }}</p>
            <p v-if="prospectActif.telephone"><span class="font-medium">Tél :</span> {{ prospectActif.telephone }}</p>
            <p v-if="prospectActif.followers"><span class="font-medium">Instagram :</span> {{ prospectActif.followers }} followers</p>
          </div>
          <!-- Notes libres -->
          <div>
            <label class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Notes personnelles</label>
            <textarea
              v-model="noteActuelle"
              rows="5"
              placeholder="Ajouter vos notes sur ce prospect..."
              class="w-full text-sm border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 resize-none"
            ></textarea>
          </div>
          <!-- Date dernier contact -->
          <div>
            <label class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Dernier contact</label>
            <input
              v-model="dateDernierContact"
              type="date"
              class="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <button
            @click="sauvegarderNotes"
            class="w-full px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-xl transition"
          >
            Sauvegarder
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Objections -->
    <div class="bg-white rounded-xl border border-gray-200 p-6">
      <button @click="showObjections = !showObjections" class="flex items-center justify-between w-full">
        <h4 class="font-semibold text-gray-900">Réponses aux objections</h4>
        <ChevronDownIcon :class="['h-5 w-5 text-gray-400 transition-transform', showObjections ? 'rotate-180' : '']" />
      </button>
      <div v-if="showObjections" class="mt-4 space-y-4">
        <div v-for="obj in objections" :key="obj.titre" class="border border-gray-100 rounded-xl p-4">
          <div class="flex items-center justify-between mb-2">
            <p class="text-sm font-semibold text-gray-700">{{ obj.titre }}</p>
            <button @click="copierTexte(obj.reponse, obj.titre)" class="text-xs text-primary-600 hover:text-primary-800 flex items-center gap-1">
              <ClipboardDocumentIcon class="h-3.5 w-3.5" />
              {{ copieId === obj.titre ? 'Copié !' : 'Copier' }}
            </button>
          </div>
          <p class="text-sm text-gray-600 whitespace-pre-line">{{ obj.reponse }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import {
  PlusIcon,
  MagnifyingGlassIcon,
  PhoneIcon,
  GlobeAltIcon,
  XMarkIcon,
  ClipboardDocumentIcon,
  ChevronDownIcon
} from '@heroicons/vue/24/outline'

// ─── Types ───────────────────────────────────────────────────────────────────

interface Prospect {
  id: number
  nom: string
  type: string
  niche: 'beaute' | 'resto'
  ville: string
  priorite: 1 | 2 | 3
  statut: string
  instagram?: string
  facebook?: string
  telephone?: string
  site?: string
  adresse?: string
  followers?: string
  angle: string
  badge?: string
  notes?: string
  dateDernierContact?: string
}

// ─── Données prospects ────────────────────────────────────────────────────────

const prospects = ref<Prospect[]>([
  // BEAUTÉ SAINT-MALO
  { id: 1, nom: 'Passion Beauté', type: 'Institut + Parfumerie', niche: 'beaute', ville: 'Saint-Malo', priorite: 3, statut: 'a_contacter', angle: 'Services variés : épilation, soins visage/corps, maquillage — besoin de communication régulière multi-services' },
  { id: 2, nom: "L'instant by Claire", type: 'Institut innovant', niche: 'beaute', ville: 'Saint-Malo', priorite: 3, statut: 'a_contacter', adresse: '18 Rue Théodore Monod, 35400 Saint-Malo', telephone: '+33 3329-940-8117', instagram: 'https://www.instagram.com/linstantbyclaire/', angle: 'Vos innovations beauté (Hydrofacial, dermopigmentation) méritent une communication digitale à la hauteur' },
  { id: 3, nom: 'A Corps Parfait', type: 'Institut', niche: 'beaute', ville: 'Saint-Malo', priorite: 2, statut: 'a_contacter', angle: 'Ouvert 7j/7 — votre disponibilité mérite une présence quotidienne sur les réseaux' },
  { id: 4, nom: 'Sibelle', type: 'Institut & Spa', niche: 'beaute', ville: 'Saint-Malo', priorite: 2, statut: 'a_contacter', angle: 'Soins esthétiques + ongles + épilation = beaucoup de contenu à valoriser chaque semaine' },
  { id: 5, nom: 'Angély Spa', type: 'Institut & Spa premium', niche: 'beaute', ville: 'Saint-Malo', priorite: 3, statut: 'a_contacter', adresse: '8 boulevard Théodore Botrel, 35400 Saint-Malo', telephone: '02 99 46 16 06', site: 'http://www.angely-spa.fr', angle: 'Votre positionnement premium Sothys mérite une présence social media à votre image' },
  { id: 6, nom: 'Phytomer Spa & Wellness', type: 'Spa 500m²', niche: 'beaute', ville: 'Saint-Malo', priorite: 2, statut: 'a_contacter', angle: 'Espace sophistiqué 500m² — la visibilité digitale doit être à la hauteur de l\'expérience' },
  { id: 7, nom: 'Skin Liss Expert', type: 'Centre esthétique haute techno', niche: 'beaute', ville: 'Saint-Malo', priorite: 3, statut: 'a_contacter', adresse: '81 Rue Georges Clemenceau, 35400 Saint-Malo', telephone: '+33 2 56 52 70 55', site: 'https://www.skinlissexpert.fr/', instagram: 'https://www.instagram.com/skin_liss_expert/', followers: '242', angle: 'Votre expertise haute technologie + automatisation IA = duo parfait pour attirer de nouveaux clients' },
  // BEAUTÉ DINAN
  { id: 8, nom: 'Barbotine', type: 'Salon coiffure & beauté bio', niche: 'beaute', ville: 'Dinan', priorite: 3, statut: 'a_contacter', adresse: '4 Place du Champ Clos, 22100 Dinan', telephone: '0768287221', site: 'https://barbotineconcept.fr/', instagram: 'https://www.instagram.com/barbotineconcept/', followers: '1 179', angle: 'Votre concept bio unique GAÏA mérite une stratégie social media à la hauteur de vos valeurs' },
  { id: 9, nom: 'Star Coiffure & Institut', type: 'Salon 230m²', niche: 'beaute', ville: 'Dinan', priorite: 3, statut: 'a_contacter', adresse: '6 Rue Capitaine Hesry, 22100 Dinan', telephone: '+33 2 96 39 80 40', site: 'http://www.starcoiffure-institut.fr/', angle: 'Votre salon 230m² Kérastase mérite une présence digitale à votre échelle' },
  { id: 10, nom: "L'Atelier Intermède", type: 'Salon-atelier coiffure', niche: 'beaute', ville: 'Dinan', priorite: 2, statut: 'a_contacter', angle: 'Expert coloration, mèches, balayage — les tendances se montrent, pas seulement se font' },
  { id: 11, nom: 'Institut beauté Dinan', type: 'Institut', niche: 'beaute', ville: 'Dinan', priorite: 1, statut: 'a_contacter', angle: 'Présence à identifier — fort potentiel si faible présence digitale actuelle' },
  // RESTAURATION SAINT-MALO
  { id: 12, nom: 'Brasserie du Sillon', type: 'Brasserie', niche: 'resto', ville: 'Saint-Malo', priorite: 2, statut: 'a_contacter', angle: 'Référencé Petit Futé — votre notoriété mérite une communication sociale quotidienne' },
  { id: 13, nom: 'Brasserie du Café de l\'Ouest', type: 'Brasserie', niche: 'resto', ville: 'Saint-Malo', priorite: 2, statut: 'a_contacter', angle: 'Maison Hector — une identité forte à amplifier sur les réseaux' },
  { id: 14, nom: 'Le Bistro de Jean', type: 'Bistrot', niche: 'resto', ville: 'Saint-Malo', priorite: 2, statut: 'a_contacter', angle: 'Bistrot populaire — menu du jour automatisé = gain de temps chaque matin' },
  { id: 15, nom: 'Bistro Barrière Saint-Malo', type: 'Bistrot', niche: 'resto', ville: 'Saint-Malo', priorite: 3, statut: 'a_contacter', angle: 'Bon rapport qualité/prix TheFork — valoriser cet atout en contenu social régulier' },
  { id: 16, nom: "L'Armateur", type: 'Restaurant', niche: 'resto', ville: 'Saint-Malo', priorite: 3, statut: 'a_contacter', angle: 'Note 9.5 TheFork — capitaliser sur cette excellence pour attirer de nouveaux couverts' },
  { id: 17, nom: 'Bistro Autour du Beurre Bordier', type: 'Bistrot gastronomique', niche: 'resto', ville: 'Saint-Malo', priorite: 3, statut: 'a_verifier', adresse: '7 Rue de l\'Orme, 35400 Saint-Malo', angle: '⚠️ Vérifier statut ouverture — Association Jean-Yves Bordier, fort potentiel notoriété', badge: '⚠️ À vérifier' },
  { id: 18, nom: 'Le Bistrot de Solidor', type: 'Bistrot', niche: 'resto', ville: 'Saint-Malo', priorite: 3, statut: 'a_contacter', adresse: '1 Place Saint-Pierre, 35400 Saint-Malo', site: 'https://www.lebistrotdesolidor.com/', instagram: 'https://www.instagram.com/le_bistrot_de_solidor/', angle: 'Cuisine de saison changeante = besoin de communication dynamique quotidienne' },
  // RESTAURATION DINAN
  { id: 19, nom: 'Miette', type: 'Restaurant', niche: 'resto', ville: 'Dinan', priorite: 3, statut: 'a_contacter', angle: 'Recommandé TheFork 2026 — transformation de la notoriété en trafic social régulier' },
  { id: 20, nom: 'Le Saint-Louis', type: 'Restaurant', niche: 'resto', ville: 'Dinan', priorite: 3, statut: 'a_contacter', angle: 'Top TheFork + Yelp — crédibilité à amplifier sur Instagram/Facebook' },
  { id: 21, nom: 'Colibri', type: 'Bistrot contemporain', niche: 'resto', ville: 'Dinan', priorite: 3, statut: 'a_contacter', adresse: '14 rue de la Mittrie, 22100 Dinan', telephone: '+33 2 96 83 97 89', site: 'https://colibri-dinan.com/', instagram: 'https://www.instagram.com/colibri_dinan/', followers: '3 457', angle: 'Votre reconnaissance Michelin + notre IA = visibilité maximale pour votre restaurant', badge: '🌟 Michelin' },
  { id: 22, nom: 'La Table de Bernadette', type: 'Restaurant', niche: 'resto', ville: 'Dinan', priorite: 2, statut: 'a_contacter', angle: 'Yelp top 2026 — une réputation locale à amplifier sur les réseaux sociaux' },
  { id: 23, nom: 'Le Cosy Grill', type: 'Grill/Bistrot', niche: 'resto', ville: 'Dinan', priorite: 2, statut: 'a_contacter', angle: 'Menu grill régulier = publications automatisées faciles et efficaces' },
  { id: 24, nom: 'La Courtine', type: 'Restaurant', niche: 'resto', ville: 'Dinan', priorite: 2, statut: 'a_contacter', angle: 'Présence Yelp — développer la visibilité Instagram pour attirer les touristes' },
  { id: 25, nom: 'Crêperie Ahna', type: 'Crêperie traditionnelle', niche: 'resto', ville: 'Dinan', priorite: 3, statut: 'a_contacter', adresse: '7 Rue de la Poissonnerie, 22100 Dinan', telephone: '02 96 39 09 13', site: 'https://creperie-ahna.com/', angle: '4 générations de savoir-faire + marketing moderne = succès garanti' },
  { id: 26, nom: 'Le Cantorbery', type: 'Restaurant', niche: 'resto', ville: 'Dinan', priorite: 2, statut: 'a_contacter', angle: 'Bonne réputation Yelp — visibilité à développer pour la clientèle touristique' },
])

// ─── Config ───────────────────────────────────────────────────────────────────

const statuts = [
  { id: 'a_contacter', label: 'À contacter' },
  { id: 'a_verifier', label: 'À vérifier' },
  { id: 'contact_envoye', label: 'Contact envoyé' },
  { id: 'relance', label: 'Relance' },
  { id: 'rdv_planifie', label: 'RDV planifié' },
  { id: 'rdv_fait', label: 'RDV fait' },
  { id: 'client', label: 'Client ✅' },
  { id: 'refuse', label: 'Refusé' },
]

const statutClasses: Record<string, string> = {
  a_contacter: 'bg-gray-100 text-gray-700',
  a_verifier: 'bg-amber-100 text-amber-700',
  contact_envoye: 'bg-blue-100 text-blue-700',
  relance: 'bg-purple-100 text-purple-700',
  rdv_planifie: 'bg-indigo-100 text-indigo-700',
  rdv_fait: 'bg-cyan-100 text-cyan-700',
  client: 'bg-green-100 text-green-700',
  refuse: 'bg-red-100 text-red-700',
}

const canaux = [
  { id: 'instagram', label: '📱 Instagram DM' },
  { id: 'facebook', label: '💬 Facebook' },
  { id: 'email', label: '📧 Email' },
]

const typesMessage = [
  { id: 'premier', label: '1er contact' },
  { id: 'relance1', label: 'Relance J+5' },
  { id: 'relance2', label: 'Relance finale J+12' },
]

// ─── State ────────────────────────────────────────────────────────────────────

const search = ref('')
const filterNiche = ref('')
const filterStatut = ref('')
const filterPriorite = ref('')
const showScriptModal = ref(false)
const showNotesModal = ref(false)
const showAddModal = ref(false)
const showObjections = ref(false)
const prospectActif = ref<Prospect | null>(null)
const canalActif = ref('instagram')
const typeMessageActif = ref('premier')
const copie = ref(false)
const copieId = ref('')
const noteActuelle = ref('')
const dateDernierContact = ref('')

const vars = ref({
  votrePrenom: 'Bruno',
  prenomContact: '',
  clientExistant: '',
  villeClient: 'Saint-Malo',
})

// ─── Computed ─────────────────────────────────────────────────────────────────

const prospectsFiltres = computed(() => {
  return prospects.value.filter(p => {
    const matchSearch = !search.value || p.nom.toLowerCase().includes(search.value.toLowerCase()) || p.ville.toLowerCase().includes(search.value.toLowerCase())
    const matchNiche = !filterNiche.value || p.niche === filterNiche.value
    const matchStatut = !filterStatut.value || p.statut === filterStatut.value
    const matchPriorite = !filterPriorite.value || p.priorite === parseInt(filterPriorite.value)
    return matchSearch && matchNiche && matchStatut && matchPriorite
  })
})

const kpis = computed(() => [
  { label: 'Total prospects', value: prospects.value.length, color: 'text-gray-900' },
  { label: 'Contactés', value: prospects.value.filter(p => ['contact_envoye', 'relance', 'rdv_planifie', 'rdv_fait', 'client'].includes(p.statut)).length, color: 'text-blue-600' },
  { label: 'RDV / Clients', value: prospects.value.filter(p => ['rdv_planifie', 'rdv_fait', 'client'].includes(p.statut)).length, color: 'text-indigo-600' },
  { label: 'Clients signés', value: prospects.value.filter(p => p.statut === 'client').length, color: 'text-green-600' },
])

const messageGenere = computed(() => {
  if (!prospectActif.value) return ''
  const p = prospectActif.value
  const v = vars.value
  const prenom = v.prenomContact || `l'équipe ${p.nom}`
  const client = v.clientExistant || '[NOM_CLIENT_EXISTANT]'
  const ville = v.villeClient || '[VILLE]'
  const niche = p.niche === 'beaute' ? 'beauté' : 'restauration'
  const secteur = p.niche === 'beaute' ? 'salon' : 'restaurant'

  const messages: Record<string, Record<string, string>> = {
    instagram: {
      premier: `Bonjour ${prenom},\n\nJe suis ${v.votrePrenom}, créateur de solutions digitales pour les professionnels de la ${niche} en Bretagne.\n\nJe travaille actuellement avec ${client} à ${ville} pour automatiser leur communication sur les réseaux sociaux.\n\nEn consultant votre profil Instagram, j'ai remarqué ${p.angle.split('—')[0].trim().toLowerCase()}.\n\nJ'ai développé Creavisuel, une solution qui permet aux ${secteur}s comme le vôtre de :\n✅ Publier automatiquement 3 visuels par semaine\n✅ Créer du contenu personnalisé adapté à votre identité\n✅ Gagner plusieurs heures par semaine\n\nSeriez-vous disponible pour un échange de 15 minutes cette semaine ?\n\nBien cordialement,\n${v.votrePrenom}`,
      relance1: `Bonjour ${prenom},\n\nJe reviens vers vous suite à mon message de la semaine dernière concernant Creavisuel.\n\nJe comprends que vous êtes certainement très occupé(e) avec votre ${secteur}.\n\nJustement, c'est pour cette raison que j'ai créé cette solution : permettre aux professionnels de maintenir une présence active sur les réseaux sans y consacrer trop de temps.\n\nSi le sujet vous intéresse, je suis disponible cette semaine pour un échange rapide.\n\nBien cordialement,\n${v.votrePrenom}`,
      relance2: `Bonjour ${prenom},\n\nDernier message de ma part concernant Creavisuel.\n\nSi vous souhaitez discuter de votre stratégie social media, ma porte reste ouverte.\n\nSinon, je vous souhaite plein de succès avec ${p.nom} !\n\nExcellente journée,\n${v.votrePrenom}`,
    },
    facebook: {
      premier: `Bonjour ${prenom},\n\nJe suis ${v.votrePrenom}, basé en Bretagne.\n\nJ'ai créé une solution pour aider les ${secteur}s comme le vôtre à gagner du temps sur les réseaux sociaux.\n\nJe travaille déjà avec ${client} à ${ville}, et le retour est très positif.\n\nSeriez-vous intéressé(e) pour en discuter rapidement ? Je peux vous montrer en 10-15 minutes comment ça fonctionne.\n\nBelle journée à vous,\n${v.votrePrenom}`,
      relance1: `Bonjour ${prenom},\n\nJe reviens vers vous concernant Creavisuel.\n\nSi vous êtes intéressé(e), je suis disponible cette semaine pour un échange rapide.\n\nSinon, pas de souci, je comprendrai tout à fait.\n\nCordialement,\n${v.votrePrenom}`,
      relance2: `Bonjour ${prenom},\n\nDernier message de ma part.\n\nSi jamais vous souhaitez échanger sur votre communication digitale, je suis disponible.\n\nBonne continuation à ${p.nom} !\n\n${v.votrePrenom}`,
    },
    email: {
      premier: `Objet : Solution pour automatiser vos publications Instagram/Facebook — ${p.nom}\n\nBonjour ${prenom},\n\nJe me permets de vous contacter car j'accompagne des ${secteur}s à Saint-Malo et Dinan dans leur communication digitale.\n\nJe travaille notamment avec ${client} à ${ville}, qui utilise Creavisuel pour automatiser ses publications sur les réseaux sociaux.\n\nLe constat que je fais souvent :\nLes professionnels de la ${niche} manquent de temps pour publier régulièrement du contenu de qualité sur les réseaux, alors que c'est essentiel pour attirer de nouveaux clients.\n\nLa solution Creavisuel :\nUne plateforme tout-en-un qui génère automatiquement votre contenu, adapté à votre identité visuelle et publié automatiquement.\n\nRésultats concrets :\n- Gain de temps : 5-6h par semaine économisées\n- Régularité : publications automatiques sans effort\n- Qualité : visuels professionnels à votre image\n\nSeriez-vous disponible pour un appel de 15 minutes cette semaine ?\n\nBien cordialement,\n${v.votrePrenom}\nCréateur de Creavisuel`,
      relance1: `Objet : Suite à mon message de la semaine dernière — ${p.nom}\n\nBonjour ${prenom},\n\nJe reviens vers vous concernant Creavisuel suite à mon précédent message.\n\nJe sais que votre secteur est exigeant et que vous manquez certainement de temps — c'est précisément pour cela que j'ai créé cette solution.\n\nSi vous êtes intéressé(e), je suis disponible cette semaine pour un échange rapide.\n\nCordialement,\n${v.votrePrenom}`,
      relance2: `Objet : Dernier message — Creavisuel pour ${p.nom}\n\nBonjour ${prenom},\n\nDernier message de ma part concernant Creavisuel.\n\nSi jamais vous souhaitez échanger sur votre communication digitale, ma porte reste ouverte.\n\nJe vous souhaite beaucoup de succès !\n\n${v.votrePrenom}`,
    }
  }

  return messages[canalActif.value]?.[typeMessageActif.value] || ''
})

// ─── Objections ───────────────────────────────────────────────────────────────

const objections = [
  {
    titre: '"Je n\'ai pas le budget"',
    reponse: `Je comprends tout à fait.\n\nPour information, Creavisuel est à partir de 149€/mois, soit moins de 5€ par jour pour une présence professionnelle quotidienne sur vos réseaux.\n\nC'est un investissement qui se rentabilise rapidement : 1 à 2 clients supplémentaires par mois suffisent amplement.\n\nMais je respecte votre situation actuelle. Si cela change, n'hésitez pas à revenir vers moi.`
  },
  {
    titre: '"Je gère déjà moi-même mes réseaux"',
    reponse: `C'est excellent que vous soyez déjà actif(ve) sur les réseaux !\n\nCreavisuel n'est pas là pour remplacer ce que vous faites, mais pour vous faire gagner du temps sur la partie répétitive afin que vous puissiez vous concentrer sur votre cœur de métier.\n\nBeaucoup de mes clients géraient déjà leurs réseaux, mais y passaient 6-8h par semaine. Aujourd'hui ils n'y passent plus que 1-2h pour le même résultat.`
  },
  {
    titre: '"Je ne suis pas sûr(e) que les réseaux soient utiles"',
    reponse: `C'est une question légitime.\n\nQuelques chiffres pour la Bretagne :\n- 78% des consommateurs consultent Instagram/Facebook avant de choisir un établissement\n- Les établissements avec une présence active ont en moyenne 30% de clients en plus\n\nSi vous souhaitez qu'on en discute sans engagement, je suis à votre disposition.`
  },
  {
    titre: '"Je vais y réfléchir"',
    reponse: `Bien sûr, c'est tout à fait normal de prendre le temps de réfléchir.\n\nN'hésitez pas à consulter creavisuel.pro ou à me recontacter si vous avez des questions.\n\nJe reste à votre disposition quand vous serez prêt(e).`
  },
]

// ─── Méthodes ─────────────────────────────────────────────────────────────────

const resetFiltres = () => {
  search.value = ''
  filterNiche.value = ''
  filterStatut.value = ''
  filterPriorite.value = ''
}

const updateStatut = (id: number, newStatut: string) => {
  const p = prospects.value.find(p => p.id === id)
  if (p) {
    p.statut = newStatut
    sauvegarderLocal()
  }
}

const ouvrirScript = (p: Prospect) => {
  prospectActif.value = p
  vars.value.prenomContact = ''
  copie.value = false
  showScriptModal.value = true
}

const ouvrirNotes = (p: Prospect) => {
  prospectActif.value = p
  noteActuelle.value = p.notes || ''
  dateDernierContact.value = p.dateDernierContact || ''
  showNotesModal.value = true
}

const sauvegarderNotes = () => {
  if (prospectActif.value) {
    prospectActif.value.notes = noteActuelle.value
    prospectActif.value.dateDernierContact = dateDernierContact.value
    sauvegarderLocal()
  }
  showNotesModal.value = false
}

const updateStatutEtFermer = (statut: string) => {
  if (prospectActif.value) {
    updateStatut(prospectActif.value.id, statut)
    prospectActif.value.statut = statut
  }
  showScriptModal.value = false
}

const copierMessage = async () => {
  await navigator.clipboard.writeText(messageGenere.value)
  copie.value = true
  setTimeout(() => { copie.value = false }, 2000)
}

const copierTexte = async (texte: string, id: string) => {
  await navigator.clipboard.writeText(texte)
  copieId.value = id
  setTimeout(() => { copieId.value = '' }, 2000)
}

const sauvegarderLocal = () => {
  localStorage.setItem('crm_prospects', JSON.stringify(prospects.value))
}

// Charger depuis localStorage au démarrage
const savedData = localStorage.getItem('crm_prospects')
if (savedData) {
  try {
    const saved = JSON.parse(savedData) as Prospect[]
    saved.forEach(savedP => {
      const p = prospects.value.find(p => p.id === savedP.id)
      if (p) {
        p.statut = savedP.statut
        p.notes = savedP.notes
        p.dateDernierContact = savedP.dateDernierContact
      }
    })
  } catch {}
}
</script>
