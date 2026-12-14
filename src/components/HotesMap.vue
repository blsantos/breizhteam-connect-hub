<template>
  <div class="w-full h-96 rounded-lg overflow-hidden shadow-lg">
    <div ref="mapContainer" class="w-full h-full"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, nextTick } from 'vue'
import L from 'leaflet'
import type { Hote } from '@/services/breizhteam'

// Fix for Leaflet default markers in production
import 'leaflet/dist/leaflet.css'
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

interface Props {
  hotes: Hote[]
  selectedHote?: Hote | null
}

const props = withDefaults(defineProps<Props>(), {
  selectedHote: null
})

const mapContainer = ref<HTMLElement>()
let map: L.Map | null = null
const markers: L.Marker[] = []

// Custom icons for different types of establishments
const createCustomIcon = (status: string, type: string) => {
  const statusColors = {
    'Actif': '#059669', // green-600
    'En Attente': '#d97706', // amber-600
    'Inactif': '#6b7280' // gray-500
  }
  
  const color = statusColors[status as keyof typeof statusColors] || statusColors['En Attente']
  
  // Icons by type
  const typeIcons = {
    'Restaurant': '🍽️',
    'Bar': '🍻',
    'Café': '☕',
    'Hôtel': '🏨',
    'Espace événementiel': '🎪'
  }
  
  const icon = typeIcons[type as keyof typeof typeIcons] || '🏢'
  
  return L.divIcon({
    html: `
      <div style="
        background-color: ${color};
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 6px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
      ">
        ${icon}
      </div>
    `,
    className: 'custom-hote-icon',
    iconSize: [24, 24],
    iconAnchor: [12, 12]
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

  // Add markers for hotes with GPS coordinates
  updateMarkers()
}

const updateMarkers = () => {
  if (!map) return

  // Clear existing markers
  markers.forEach(marker => map?.removeLayer(marker))
  markers.length = 0

  // Add markers for hotes with valid GPS coordinates
  props.hotes.forEach(hote => {
    if (hote.latitude && hote.longitude) {
      const lat = parseFloat(hote.latitude)
      const lng = parseFloat(hote.longitude)
      
      // Validate coordinates
      if (!isNaN(lat) && !isNaN(lng) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180) {
        const marker = L.marker([lat, lng], {
          icon: createCustomIcon(hote.status, hote.type)
        }).addTo(map!)

        // Create popup content
        const popupContent = `
          <div class="p-3 min-w-64">
            <div class="flex items-center mb-3">
              ${hote.logo 
                ? `<img src="${hote.logo}" 
                     alt="Logo ${hote.nom}" 
                     class="w-12 h-12 rounded-full object-cover mr-3 border-2 border-gray-200">`
                : `<div class="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center mr-3">
                     <span class="text-xl">♖</span>
                   </div>`
              }
              <div>
                <h3 class="font-bold text-gray-900 text-lg">${hote.nom}</h3>
                <p class="text-sm text-primary-600 font-medium">${hote.type || 'Établissement'}</p>
                <div class="flex items-center mt-1">
                  <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    hote.status === 'Actif' ? 'bg-green-100 text-green-800' :
                    hote.status === 'En Attente' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }">
                    ${hote.status === 'Actif' ? '🟢' : hote.status === 'En Attente' ? '🟡' : '🔴'} ${hote.status}
                  </span>
                </div>
              </div>
            </div>
            
            ${hote.description ? `<p class="text-sm text-gray-700 mb-3">${hote.description}</p>` : ''}
            
            <div class="space-y-2 mb-3">
              ${hote.adresse ? `
                <div class="flex items-start text-sm text-gray-600">
                  <span class="mr-2 mt-0.5">📍</span>
                  <div>
                    <p>${hote.adresse}</p>
                    ${hote.ville ? `<p class="font-medium">${hote.ville}</p>` : ''}
                  </div>
                </div>` : ''}
              
              ${hote.telephone ? `
                <div class="flex items-center text-sm text-gray-600">
                  <span class="mr-2">📞</span>
                  <a href="tel:${hote.telephone}" class="hover:text-primary-600">${hote.telephone}</a>
                </div>` : ''}
              
              ${hote.siteWeb ? `
                <div class="flex items-center text-sm text-gray-600">
                  <span class="mr-2">🌐</span>
                  <a href="${hote.siteWeb}" target="_blank" class="hover:text-primary-600 underline">Site web</a>
                </div>` : ''}
            </div>
            
            <div class="border-t pt-3 flex gap-2">
              ${hote.telephone ? `
                <button onclick="window.open('tel:${hote.telephone}')" 
                        class="flex-1 bg-primary-600 text-white px-3 py-2 text-xs rounded hover:bg-primary-700 transition-colors">
                  📞 Appeler
                </button>` : ''}
              <button onclick="window.open('https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${hote.nom}, ${hote.adresse}, ${hote.ville}`)}')" 
                      class="flex-1 bg-gray-600 text-white px-3 py-2 text-xs rounded hover:bg-gray-700 transition-colors">
                🗺️ Directions
              </button>
            </div>
          </div>
        `

        marker.bindPopup(popupContent, {
          maxWidth: 300,
          className: 'custom-hote-popup'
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

// Watch for changes in hotes prop
watch(() => props.hotes, () => {
  updateMarkers()
}, { deep: true })

// Watch for selected hote to focus on specific marker
watch(() => props.selectedHote, (selectedHote) => {
  if (!map || !selectedHote) return

  if (selectedHote.latitude && selectedHote.longitude) {
    const lat = parseFloat(selectedHote.latitude)
    const lng = parseFloat(selectedHote.longitude)
    
    if (!isNaN(lat) && !isNaN(lng)) {
      map.setView([lat, lng], 15)
      
      // Find and open the popup for this hote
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
.custom-hote-popup .leaflet-popup-content-wrapper {
  border-radius: 12px;
  box-shadow: 0 8px 25px -5px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
}

.custom-hote-popup .leaflet-popup-content {
  margin: 0;
  line-height: 1.4;
}

.custom-hote-icon {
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