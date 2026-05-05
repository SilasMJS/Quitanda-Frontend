<script setup lang="ts">
import { ref, onMounted, computed, onBeforeUnmount } from 'vue';
import { useRouter } from 'vue-router';
import { ChevronDown, Search, MapPin } from 'lucide-vue-next';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import QProducerCard from '@/components/QProducerCard.vue';
import QProductGrid from '@/components/QProductGrid.vue';
import QCategoryFilter from '@/components/QCategoryFilter.vue';
import { comunidadeService } from '@/services/comunidades';
import { vendedorService } from '@/services/vendedores';
import { produtoService } from '@/services/produtos';
import { useLocationStore } from '@/stores/location';
import { watch } from 'vue';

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
const searchQuery = ref('');
const activeCategoryId = ref('todos');
const isCommunityDropdownOpen = ref(false);
const communities = ref<any[]>([]);
const nearbySellers = ref<any[]>([]);
const allProducts = ref<any[]>([]);
const loading = ref(true);

const mapContainer = ref<HTMLElement | null>(null);
let map: L.Map | null = null;
let userMarker: L.Circle | null = null;

const categories = [
  { id: 'todos', name: 'Todos', icon: '🧺' },
  { id: 'frutas', name: 'Frutas', icon: '🍎' },
  { id: 'legumes', name: 'Legumes', icon: '🥦' },
  { id: 'doces', name: 'Doces', icon: '🍯' },
  { id: 'bolos', name: 'Bolos', icon: '🍰' },
  { id: 'artesanais', name: 'Artesanais', icon: '🏺' },
  { id: 'ovos', name: 'Ovos e Leite', icon: '🥚' },
];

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
      radius: 150
    }).addTo(map);
  }
};

watch(() => [locationStore.latitude, locationStore.longitude], ([lat, lng]) => {
  if (lat && lng) {
    updateMapCenter(lat as number, lng as number);
  }
});

onMounted(async () => {
  try {
    const [comunidadesData, vendedoresData, produtosData] = await Promise.all([
      comunidadeService.listarTodas(),
      vendedorService.listarTodos(),
      produtoService.listarBase()
    ]);
    communities.value = comunidadesData;
    nearbySellers.value = vendedoresData;
    allProducts.value = produtosData;

    // Inicializa o mapa pequeno da home
    if (mapContainer.value) {
      map = L.map(mapContainer.value, {
        zoomControl: false,
        attributionControl: false,
        scrollWheelZoom: false 
      }).setView([-5.0919, -42.8034], 13);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

      communities.value.forEach(comm => {
        if (comm.latitude && comm.longitude) {
          L.marker([comm.latitude, comm.longitude]).addTo(map!);
        }
      });

      if (locationStore.latitude && locationStore.longitude) {
        updateMapCenter(locationStore.latitude, locationStore.longitude);
      } else {
        const markers = communities.value
          .filter(c => c.latitude && c.longitude)
          .map(c => [c.latitude, c.longitude] as L.LatLngExpression);
        
        if (markers.length > 0) {
          const bounds = L.latLngBounds(markers);
          map.fitBounds(bounds, { padding: [20, 20] });
        }
      }
    }
  } catch (error) {
    console.error('Erro ao carregar dados:', error);
  } finally {
    loading.value = false;
  }
});

onBeforeUnmount(() => {
  if (map) map.remove();
});

// Mapeamento dos produtos para o formato dos componentes
const mappedProducts = computed(() => {
  return allProducts.value.map(p => ({
    id: p.id,
    name: p.nome,
    producer: "Quitanda Local",
    price: "R$ 0,00", // Preço base ou a consultar
    image: p.imagem_url || 'https://via.placeholder.com/150',
    categoria: p.categoria
  }));
});

// Filtros por categoria real do banco usando os produtos mapeados
const filteredProducts = computed(() => {
  let filtered = mappedProducts.value;
  
  if (activeCategoryId.value !== 'todos') {
    filtered = filtered.filter(p => p.categoria === activeCategoryId.value);
  }
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    filtered = filtered.filter(p => p.name.toLowerCase().includes(query));
  }
  
  return filtered;
});

const artesanais = computed(() => filteredProducts.value.filter(p => p.categoria === 'artesanais'));
const bolos = computed(() => filteredProducts.value.filter(p => p.categoria === 'bolos'));
const frutas = computed(() => filteredProducts.value.filter(p => p.categoria === 'frutas'));
const outros = computed(() => filteredProducts.value.filter(p => !['artesanais', 'bolos', 'frutas'].includes(p.categoria)));

const goToCommunity = (id: string) => {
  router.push(`/community/${id}`);
};

const handleCategorySelect = (id: string) => {
  activeCategoryId.value = id;
};
</script>

<template>
  <div class="min-h-screen bg-white flex flex-col font-sans">
    <Header />

    <main class="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-1">
      
      <!-- Search Area -->
      <div class="flex flex-col md:flex-row gap-4 mb-16">
        <div class="relative">
          <button 
            @click="isCommunityDropdownOpen = !isCommunityDropdownOpen"
            class="flex items-center justify-between gap-4 px-4 py-3 bg-[#B2F5D1] rounded-lg text-[#01A66F] font-medium min-w-[180px]"
          >
            Comunidades
            <ChevronDown :size="18" />
          </button>
          <div v-if="isCommunityDropdownOpen" class="absolute top-full left-0 mt-1 w-full bg-white border border-gray-100 rounded-lg shadow-xl z-50 overflow-hidden">
            <button v-for="c in communities" :key="c.id" @click="goToCommunity(c.id)" class="w-full text-left px-4 py-3 hover:bg-gray-50 text-sm text-gray-700 font-bold border-b border-gray-50 last:border-0">
              {{ c.nome }}
            </button>
          </div>
        </div>

        <div class="flex-1 relative">
          <input 
            type="text" 
            v-model="searchQuery"
            placeholder="Pesquisar"
            class="w-full bg-[#B2F5D1] border-none rounded-lg py-3 pl-12 pr-4 outline-none text-[#01A66F] placeholder-[#01A66F]/60"
          />
          <Search class="absolute left-4 top-3.5 text-[#01A66F]" :size="20" />
        </div>
      </div>

      <!-- Em Destaque -->
      <section class="mb-16 text-center">
        <h2 class="text-xl font-bold text-gray-800 mb-8 uppercase tracking-widest">Em Destaque</h2>
        <div class="flex flex-wrap justify-center gap-8 md:gap-16">
          <div 
            v-for="comm in communities" 
            :key="comm.id"
            @click="goToCommunity(comm.id)"
            class="flex flex-col items-center cursor-pointer group"
          >
            <div class="w-24 h-24 md:w-32 md:h-32 bg-gray-200 rounded-full mb-3 overflow-hidden border-4 border-transparent group-hover:border-[#B2F5D1] transition-all shadow-sm">
              <img :src="comm.imagem_url || 'https://via.placeholder.com/150'" class="w-full h-full object-cover" />
            </div>
            <span class="text-xs font-bold text-gray-700 max-w-[100px] leading-tight">{{ comm.nome }}</span>
          </div>
        </div>
      </section>

      <!-- Main Banner -->
      <section class="relative h-[300px] md:h-[450px] rounded-3xl overflow-hidden mb-20 shadow-lg border border-gray-100">
        <img src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=1200&q=80" class="w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-center p-12">
          <p class="text-white text-xl md:text-3xl font-medium text-center max-w-3xl leading-snug">
            Aproximando saúde e produtos de qualidade para você
          </p>
        </div>
      </section>

      <!-- Melhores Produtos -->
      <section class="mb-20">
        <h2 class="text-2xl font-bold text-gray-800 mb-1">Melhores Produtos</h2>
        <p class="text-gray-400 text-sm mb-12 font-medium italic">Veja produtos caseiros e saborosos pertinho de você</p>

        <!-- Filtro de Categorias -->
        <QCategoryFilter 
          :categories="categories" 
          :activeCategory="activeCategoryId"
          @select="handleCategorySelect"
        />

        <!-- Exibição por Categorias (Quando 'todos' está selecionado) -->
        <div v-if="activeCategoryId === 'todos'">
          <!-- Artesanais -->
          <div v-if="artesanais.length > 0" class="mb-16">
            <h3 class="text-center text-lg font-bold text-gray-700 mb-8 uppercase tracking-[0.2em]">Artesanais</h3>
            <QProductGrid :products="artesanais" />
          </div>

          <!-- Bolos -->
          <div v-if="bolos.length > 0" class="mb-16">
            <h3 class="text-center text-lg font-bold text-gray-700 mb-8 uppercase tracking-[0.2em]">Bolos e Pães Caseiros</h3>
            <QProductGrid :products="bolos" />
          </div>

          <!-- Frutas -->
          <div v-if="frutas.length > 0" class="mb-16">
            <h3 class="text-center text-lg font-bold text-gray-700 mb-8 uppercase tracking-[0.2em]">Frutas da Estação</h3>
            <QProductGrid :products="frutas" />
          </div>

          <!-- Outros -->
          <div v-if="outros.length > 0" class="mb-16">
            <h3 class="text-center text-lg font-bold text-gray-700 mb-8 uppercase tracking-[0.2em]">Outras Variedades</h3>
            <QProductGrid :products="outros" />
          </div>
        </div>

        <!-- Exibição Filtrada (Quando uma categoria específica está selecionada) -->
        <div v-else>
          <div v-if="filteredProducts.length > 0">
            <h3 class="text-center text-lg font-bold text-gray-700 mb-8 uppercase tracking-[0.2em]">
              {{ categories.find(c => c.id === activeCategoryId)?.name }}
            </h3>
            <QProductGrid :products="filteredProducts" />
          </div>
          <div v-else class="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
            <span class="text-4xl mb-4 block">🔍</span>
            <p class="text-gray-500 font-medium">Nenhum produto encontrado nesta categoria no momento.</p>
          </div>
        </div>
      </section>

      <!-- Bottom Grid -->
      <section class="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
        <div>
          <h2 class="text-xl font-bold text-gray-800 mb-8">Ver no Mapa</h2>
          <div class="h-80 bg-gray-50 rounded-3xl overflow-hidden border border-gray-100 shadow-inner relative">
             <div ref="mapContainer" class="absolute inset-0 z-0"></div>
             <!-- Loading Overlay para o mini mapa -->
             <div v-if="loading" class="absolute inset-0 bg-gray-50 flex items-center justify-center z-10">
                <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-[#01A66F]"></div>
             </div>
          </div>
        </div>

        <div>
          <h2 class="text-xl font-bold text-gray-800 mb-8 font-black uppercase tracking-tight">Vendedores Perto de Você</h2>
          <div v-if="loading" class="grid grid-cols-4 gap-4">
             <div v-for="i in 4" :key="i" class="aspect-square bg-gray-50 animate-pulse rounded-2xl"></div>
          </div>
          <div v-else class="grid grid-cols-4 gap-6">
            <QProducerCard 
              v-for="seller in nearbySellers" 
              :key="seller.id" 
              :name="seller.nome_fantasia"
              :image="seller.imagem_url"
            />
          </div>
        </div>
      </section>

    </main>

    <Footer />
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap');

:deep(h2), :deep(h1), :deep(h3), span {
  font-family: 'Inter', sans-serif;
}
</style>
