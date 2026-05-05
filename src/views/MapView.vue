<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch } from 'vue';
import { useRouter } from 'vue-router';
import { RotateCcw, MapPin } from 'lucide-vue-next';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import { comunidadeService } from '@/services/comunidades';
import { useLocationStore } from '@/stores/location';

// Correção para ícones do Leaflet no Vite
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
});
L.Marker.prototype.options.icon = DefaultIcon;

const router = useRouter();
const locationStore = useLocationStore();
const mapContainer = ref<HTMLElement | null>(null);
let map: L.Map | null = null;
let userMarker: L.Circle | null = null;
const communities = ref<any[]>([]);
const loading = ref(true);

const updateMapCenter = (lat: number, lng: number) => {
  if (!map) return;
  map.setView([lat, lng], 14);
  
  if (userMarker) {
    userMarker.setLatLng([lat, lng]);
  } else {
    userMarker = L.circle([lat, lng], {
      color: '#1976D2',
      fillColor: '#2196F3',
      fillOpacity: 0.5,
      radius: 100
    }).addTo(map).bindPopup('Você está aqui');
  }
};

// Observa mudanças na localização global
watch(() => [locationStore.latitude, locationStore.longitude], ([lat, lng]) => {
  if (lat && lng) {
    updateMapCenter(lat as number, lng as number);
  }
});

onMounted(async () => {
  try {
    communities.value = await comunidadeService.listarTodas();
    
    if (mapContainer.value) {
      map = L.map(mapContainer.value, {
        zoomControl: false,
        attributionControl: false
      }).setView([-5.0919, -42.8034], 13);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(map);

      communities.value.forEach(comm => {
        if (comm.latitude && comm.longitude) {
          L.marker([comm.latitude, comm.longitude])
            .addTo(map!)
            .bindPopup(`
              <div class="p-2 min-w-[150px]">
                <h3 class="font-bold text-[#01A66F] mb-1">${comm.nome}</h3>
                <p class="text-xs text-gray-600 mb-2">${comm.descricao_curta}</p>
                <button 
                  onclick="window.location.href='/community/${comm.id}'"
                  class="bg-[#01A66F] text-white text-[10px] px-3 py-1.5 rounded-lg w-full font-bold"
                >
                  VER PRODUTOS
                </button>
              </div>
            `);
        }
      });

      // Se o usuário já tiver uma localização detectada, foca nela
      if (locationStore.latitude && locationStore.longitude) {
        updateMapCenter(locationStore.latitude, locationStore.longitude);
      } else {
        const validMarkers = communities.value
          .filter(c => c.latitude && c.longitude)
          .map(c => [c.latitude, c.longitude] as L.LatLngExpression);
        
        if (validMarkers.length > 0) {
          const bounds = L.latLngBounds(validMarkers);
          map.fitBounds(bounds, { padding: [50, 50] });
        }
      }
    }
  } catch (error) {
    console.error('Erro ao inicializar mapa:', error);
  } finally {
    loading.value = false;
  }
});

onBeforeUnmount(() => {
  if (map) map.remove();
});
</script>

<template>
  <div class="min-h-screen bg-white flex flex-col font-sans overflow-hidden">
    <!-- Header: Desktop -->
    <Header class="hidden md:block" />

    <main class="flex-1 flex flex-col md:max-w-7xl md:mx-auto md:w-full md:px-4 sm:px-6 lg:px-8 md:py-8">
      <div class="flex flex-col gap-6 flex-1">
        <div class="hidden md:flex justify-between items-center">
          <h1 class="text-2xl font-bold text-gray-900">Mapa de Produtores</h1>
          <div class="flex items-center gap-2 text-sm text-gray-500">
            <MapPin :size="16" class="text-[#01A66F]" />
            <span>{{ communities.length }} comunidades próximas</span>
          </div>
        </div>

        <!-- Map Container -->
        <div class="relative w-full flex-1 md:h-[650px] md:rounded-3xl overflow-hidden md:shadow-2xl md:border md:border-gray-100 bg-gray-50">
          
          <div ref="mapContainer" class="absolute inset-0 z-0"></div>

          <!-- Loading Overlay -->
          <div v-if="loading" class="absolute inset-0 bg-white/80 z-30 flex items-center justify-center">
             <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-[#01A66F]"></div>
          </div>

          <!-- Floating Info Mobile -->
          <div class="absolute top-6 left-1/2 -translate-x-1/2 z-20 md:hidden w-[90%] flex flex-col items-center gap-4">
             <div class="bg-[#01A66F] text-white px-6 py-3 rounded-xl flex items-center gap-2 shadow-xl font-bold text-sm">
                <MapPin :size="18" />
                Explorar comunidades
             </div>
          </div>

          <!-- Floating Back Button (Apenas Mobile) -->
          <div class="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 md:hidden">
            <button 
              @click="router.back()"
              class="bg-[#0A2A1F] text-white px-10 py-3 rounded-xl flex items-center gap-2 shadow-2xl font-bold text-sm hover:bg-black transition-colors"
            >
              <RotateCcw :size="18" />
              VOLTAR
            </button>
          </div>
        </div>
      </div>
    </main>

    <!-- Footer: Desktop -->
    <Footer class="hidden md:block" />
  </div>
</template>

<style scoped>
/* Estilização para o Popup do Leaflet para combinar com o projeto */
:deep(.leaflet-popup-content-wrapper) {
  border-radius: 16px;
  padding: 0;
  overflow: hidden;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

:deep(.leaflet-popup-content) {
  margin: 0;
}

:deep(.leaflet-popup-tip-container) {
  display: none;
}

:deep(.leaflet-container) {
  font-family: 'Inter', sans-serif;
}
</style>
