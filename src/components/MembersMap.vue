<template>
  <div class="w-full h-96 rounded-lg overflow-hidden shadow-lg">
    <div ref="mapContainer" class="w-full h-full"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, nextTick } from 'vue'
import L from 'leaflet'
import type { Participant } from '@/services/breizhteam'

// Fix for Leaflet default markers in production
import 'leaflet/dist/leaflet.css'
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

interface Props {
  members: Participant[]
  selectedMember?: Participant | null
}

const props = withDefaults(defineProps<Props>(), {
  selectedMember: null
})

const mapContainer = ref<HTMLElement>()
let map: L.Map | null = null
const markers: L.Marker[] = []

// Custom icons for different member types
const createCustomIcon = (type: string) => {
  const colors = {
    'Team': '#1e40af', // blue-800
    'Membre': '#059669', // green-600  
    'Hôte': '#7c3aed', // purple-600
    'Visiteur': '#6b7280' // gray-500
  }
  
  const color = colors[type as keyof typeof colors] || colors['Visiteur']
  
  return L.divIcon({
    html: `
      <div style="
        background-color: ${color};
        width: 20px;
        height: 20px;
        border-radius: 50%;
        border: 2px solid white;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 10px;
        font-weight: bold;
      ">
        ${type === 'Team' ? '⭐' : type === 'Hôte' ? '🏠' : type === 'Membre' ? '👤' : '👁️'}
      </div>
    `,
    className: 'custom-div-icon',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  })
}

const initializeMap = () => {
  if (!mapContainer.value) return

  // Center on Brittany, France
  map = L.map(mapContainer.value).setView([48.2020, -2.9326], 8)

  // Add OpenStreetMap tiles
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map)

  // Add markers for members with GPS coordinates
  updateMarkers()
}

const updateMarkers = () => {
  if (!map) return

  // Clear existing markers
  markers.forEach(marker => map?.removeLayer(marker))
  markers.length = 0

  // Add markers for members with valid GPS coordinates
  props.members.forEach(member => {
    if (member.latitude && member.longitude) {
      const lat = parseFloat(member.latitude)
      const lng = parseFloat(member.longitude)
      
      // Validate coordinates
      if (!isNaN(lat) && !isNaN(lng) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180) {
        const marker = L.marker([lat, lng], {
          icon: createCustomIcon(member.type || 'Visiteur')
        }).addTo(map!)

        // Create popup content
        const popupContent = `
          <div class="p-2 min-w-48">
            <div class="flex items-center mb-2">
              ${member.profilImg || member.photo || member.logo 
                ? `<img src="${member.profilImg || member.photo || member.logo}" 
                     alt="${member.prenom} ${member.nom}" 
                     class="w-10 h-10 rounded-full object-cover mr-3">`
                : `<div class="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center mr-3">
                     <span class="text-gray-600">👤</span>
                   </div>`
              }
              <div>
                <h3 class="font-semibold text-gray-900">${member.prenom} ${member.nom}</h3>
                <p class="text-sm text-gray-600">${member.type || 'Visiteur'}</p>
              </div>
            </div>
            
            ${member.entreprise ? `<p class="text-sm font-medium text-blue-600 mb-1">${member.entreprise}</p>` : ''}
            ${member.domaineActivite ? `<p class="text-xs text-gray-500 mb-2">${member.domaineActivite}</p>` : ''}
            
            ${member.ville ? `<p class="text-xs text-gray-600 mb-1">📍 ${member.ville}</p>` : ''}
            ${member.telephone ? `<p class="text-xs text-gray-600 mb-1">📞 ${member.telephone}</p>` : ''}
            
            ${member.etiquettes && member.etiquettes.length > 0 
              ? `<div class="mt-2">
                   ${member.etiquettes.map(tag => 
                     `<span class="inline-block px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full mr-1 mb-1">
                        🏷️ ${tag}
                      </span>`
                   ).join('')}
                 </div>`
              : ''
            }
          </div>
        `

        marker.bindPopup(popupContent, {
          maxWidth: 250,
          className: 'custom-popup'
        })

        markers.push(marker)
      }
    }
  })

  // Fit bounds to show all markers
  if (markers.length > 0) {
    const group = new L.FeatureGroup(markers)
    map.fitBounds(group.getBounds().pad(0.1))
  }
}

// Watch for changes in members prop
watch(() => props.members, () => {
  updateMarkers()
}, { deep: true })

// Watch for selected member to focus on specific marker
watch(() => props.selectedMember, (selectedMember) => {
  if (!map || !selectedMember) return

  if (selectedMember.latitude && selectedMember.longitude) {
    const lat = parseFloat(selectedMember.latitude)
    const lng = parseFloat(selectedMember.longitude)
    
    if (!isNaN(lat) && !isNaN(lng)) {
      map.setView([lat, lng], 15)
      
      // Find and open the popup for this member
      markers.forEach(marker => {
        const markerLatLng = marker.getLatLng()
        if (Math.abs(markerLatLng.lat - lat) < 0.0001 && Math.abs(markerLatLng.lng - lng) < 0.0001) {
          marker.openPopup()
        }
      })
    }
  }
})

onMounted(async () => {
  await nextTick()
  initializeMap()
})
</script>

<style>
/* Custom popup styles */
.custom-popup .leaflet-popup-content-wrapper {
  border-radius: 8px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.custom-popup .leaflet-popup-content {
  margin: 0;
  line-height: 1.4;
}

.custom-div-icon {
  background: transparent !important;
  border: none !important;
}

/* Override default leaflet styles */
.leaflet-container {
  font-family: inherit;
  z-index: 10 !important;
}

/* Ensure map doesn't interfere with modals */
.leaflet-pane {
  z-index: 10 !important;
}

.leaflet-top {
  z-index: 15 !important;
}

.leaflet-popup-pane {
  z-index: 20 !important;
}

/* Custom modal overlay z-index should be higher */
[data-headlessui-state="open"] {
  z-index: 9999 !important;
}
</style>