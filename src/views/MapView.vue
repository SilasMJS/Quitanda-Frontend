<script setup lang="ts">
import { getImageUrl } from '@/services/api';


import { reactive, ref, onMounted, onBeforeUnmount, watch } from 'vue';


import InitialsAvatar from '@/components/InitialsAvatar.vue';


import { useRouter } from 'vue-router';


import { RotateCcw, MapPin, ChevronRight, Store, Search, Leaf } from 'lucide-vue-next';


import L from 'leaflet';


import 'leaflet/dist/leaflet.css';


import Header from '@/components/Header.vue';


import { comunidadeService } from '@/services/comunidades';


import { vendedorService } from '@/services/vendedores';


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





// Custom Marker para Vendedores (Podemos usar uma cor diferente, mas por hora vai o padrao)


const VendorIcon = L.icon({


    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-gold.png',


    shadowUrl: iconShadow,


    iconSize: [25, 41],


    iconAnchor: [12, 41],


    popupAnchor: [1, -34],


});








const router = useRouter();


const locationStore = useLocationStore();


const mapContainer = ref<HTMLElement | null>(null);


let map: L.Map | null = null;


let userMarker: L.Circle | null = null;


const communities = ref<any[]>([]);


const sellers = ref<any[]>([]);


const loading = ref(true);


const markers = ref<Map<string, L.Marker>>(new Map());

const brokenImages = reactive<Record<string, boolean>>({});

const getCoordinates = (item: any): L.LatLngTuple | null => {
  const latitude = Number(item.latitude ?? item.endereco?.latitude);
  const longitude = Number(item.longitude ?? item.endereco?.longitude);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
  if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) return null;
  return [latitude, longitude];
};





const updateMapCenter = (lat: number, lng: number, zoom: number = 14) => {


  if (!map) return;


  map.setView([lat, lng], zoom);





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





watch(() => [locationStore.latitude, locationStore.longitude], ([lat, lng]) => {


  if (lat && lng) {


    updateMapCenter(lat as number, lng as number);


  }


});





const focusCommunity = (comm: any) => {


  if (getCoordinates(comm) && map) {


    map.setView(getCoordinates(comm)!, 16, { animate: true, duration: 1 });


    const marker = markers.value.get(comm.id);


    if (marker) marker.openPopup();


  }


};





onMounted(async () => {


  try {


    const [commsData, sellersData] = await Promise.all([


      comunidadeService.listarTodas(),


      vendedorService.listarTodos()


    ]);


    communities.value = commsData;


    sellers.value = sellersData;





    if (mapContainer.value) {


      map = L.map(mapContainer.value, {


        zoomControl: false,


        attributionControl: false


      }).setView([-5.0919, -42.8034], 13);





      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {


        attribution: '&copy; OpenStreetMap contributors'


      }).addTo(map);





      // Renderiza Comunidades


      communities.value.forEach(comm => {


        if (getCoordinates(comm)) {


          const marker = L.marker(getCoordinates(comm)!)


            .addTo(map!)


            .bindPopup(`


              <div class="p-1 min-w-[150px] font-sans">


                <div class="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-1 flex items-center gap-1"><MapPin size="12" /> Comunidade</div>


                <h3 class="font-black text-[#01A66F] mb-1 text-base leading-tight">${comm.nome}</h3>


                <p class="text-xs text-gray-500 mb-2 leading-relaxed">${comm.descricao_curta}</p>


                <a href="/community/${comm.id}" class="text-xs font-bold text-[#01A66F] hover:underline">Ver Catálogo &rarr;</a>


              </div>


            `);


          markers.value.set(comm.id, marker);


        }


      });





      // Renderiza Vendedores


      sellers.value.forEach(vend => {


        if (getCoordinates(vend)) {


          const marker = L.marker(getCoordinates(vend)!, { icon: VendorIcon })


            .addTo(map!)


            .bindPopup(`


              <div class="p-1 min-w-[150px] font-sans">


                <div class="text-[10px] font-black uppercase text-[#FFB300] tracking-widest mb-1 flex items-center gap-1"><Store size="12" /> Produtor Local</div>


                <h3 class="font-black text-gray-900 mb-1 text-base leading-tight">${vend.nome_fantasia}</h3>


                <p class="text-xs text-gray-500 mb-2 leading-relaxed line-clamp-2">${vend.descricao || 'Produtos frescos locais'}</p>


                <a href="/producer/${vend.id}" class="text-xs font-bold text-[#FFB300] hover:underline">Ver Loja &rarr;</a>


              </div>


            `);


          markers.value.set(vend.id, marker);


        }


      });





      if (locationStore.latitude && locationStore.longitude) {


        updateMapCenter(locationStore.latitude, locationStore.longitude);


      } else {


        const validComms = communities.value
          .map(getCoordinates)
          .filter((coordinates): coordinates is L.LatLngTuple => coordinates !== null);

        const validSellers = sellers.value
          .map(getCoordinates)
          .filter((coordinates): coordinates is L.LatLngTuple => coordinates !== null);





        const allMarkers = [...validComms, ...validSellers];





        if (allMarkers.length === 1) {

          // Um único ponto: fitBounds daria zoom máximo (mapa "sumindo" de tão perto).
          // Centraliza com um zoom de bairro e deixa o usuário se aproximar manualmente.
          map.setView(allMarkers[0], 15);

        } else if (allMarkers.length > 1) {


          const bounds = L.latLngBounds(allMarkers);


          map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });


        }


      }





      // Força a re-renderização do mapa após a montagem do layout flex


      setTimeout(() => {


        if (map) map.invalidateSize();


      }, 300);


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


  <div class="h-screen bg-white flex flex-col font-sans overflow-hidden">


    <Header class="hidden md:block shrink-0" />





    <main class="flex-1 flex flex-col md:flex-row h-full overflow-hidden">


      <!-- Sidebar de Comunidades (Desktop) / Bottom Sheet (Mobile) -->


      <div class="w-full md:w-[400px] lg:w-[450px] bg-white border-t md:border-t-0 md:border-r border-gray-100 flex flex-col h-[50vh] md:h-full shrink-0 z-10 order-2 md:order-1 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] md:shadow-none">





        <!-- Header da Sidebar -->


        <div class="p-6 border-b border-gray-100 flex flex-col gap-4 bg-white">


          <div class="flex items-center justify-between">


            <h1 class="text-2xl font-black text-gray-900 tracking-tight">Comunidades</h1>


            <span class="bg-[#B2F5D1] text-[#01A66F] text-xs font-bold px-3 py-1 rounded-full">{{ communities.length }} ativas</span>


          </div>


          <p class="text-sm text-gray-500 font-medium">Encontre produtores locais perto de você e faça seu pedido online.</p>


        </div>





        <!-- Lista -->


        <div class="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50/50">


          <div v-if="loading" class="space-y-4">


             <div v-for="i in 3" :key="i" class="h-32 bg-gray-100 animate-pulse rounded-2xl"></div>


          </div>





          <div


            v-else


            v-for="comm in communities"


            :key="comm.id"


            @click="focusCommunity(comm)"


            class="bg-white border border-gray-100 p-4 rounded-3xl cursor-pointer hover:border-[#01A66F] hover:shadow-xl transition-all group flex gap-4 items-center"


          >


            <div class="w-20 h-20 bg-gray-100 rounded-2xl overflow-hidden shrink-0">


               <img
                 v-if="comm.imagem_url && !brokenImages[comm.id]"
                 :src="getImageUrl(comm.imagem_url)"
                 @error="brokenImages[comm.id] = true"
                 class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
               />


               <InitialsAvatar v-else :name="comm.nome" text-class="text-xl" />


            </div>





            <div class="flex-1">


              <h3 class="font-black text-gray-900 text-base mb-1 group-hover:text-[#01A66F] transition-colors leading-tight">{{ comm.nome }}</h3>


              <p class="text-[11px] text-gray-500 line-clamp-2 leading-relaxed mb-2 font-medium">{{ comm.descricao_curta }}</p>


              <button


                @click.stop="router.push(`/community/${comm.id}`)"


                class="text-[10px] font-black text-[#01A66F] uppercase tracking-widest flex items-center gap-1 hover:text-[#008f5d]"


              >


                Ver Catálogo <ChevronRight :size="14" />


              </button>


            </div>


          </div>


        </div>





        <!-- Mobile Back Button inside sidebar -->


        <div class="p-4 bg-white border-t border-gray-100 md:hidden">


           <button


             @click="router.push('/')"


             class="w-full bg-gray-900 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-black transition-colors"


           >


             <RotateCcw :size="16" />


             Voltar ao Início


           </button>


        </div>


      </div>





      <!-- Área do Mapa -->


      <div class="flex-1 relative order-1 md:order-2 h-[50vh] md:h-full bg-gray-100">


        <div ref="mapContainer" class="absolute inset-0 z-0 h-full w-full"></div>





        <!-- Loading Overlay Map -->


        <div v-if="loading" class="absolute inset-0 bg-white/50 backdrop-blur-sm z-30 flex items-center justify-center">


           <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-[#01A66F]"></div>


        </div>





        <!-- Floating Find My Location -->


        <button


           @click="locationStore.detectLocation()"


           class="absolute top-6 right-6 z-20 bg-white p-3 rounded-2xl shadow-xl text-gray-600 hover:text-[#01A66F] transition-colors border border-gray-100"


           title="Minha Localização"


        >


           <MapPin :size="24" />


        </button>


      </div>


    </main>


  </div>


</template>





<style scoped>


@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap');





:deep(.leaflet-popup-content-wrapper) {


  border-radius: 16px;


  padding: 0;


  overflow: hidden;


  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.15);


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





:deep(h1), :deep(h2), :deep(h3), span, button, p {


  font-family: 'Inter', sans-serif;


}


</style>


