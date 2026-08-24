<script setup lang="ts">
import { getImageUrl } from '@/services/api';
import { reactive, ref, onMounted, computed, onBeforeUnmount } from 'vue';
import { useRouter } from 'vue-router';
import { ChevronDown, Search, MapPin, Sprout, Handshake, Leaf, HeartHandshake } from 'lucide-vue-next';
import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/vue';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import QProducerCard from '@/components/QProducerCard.vue';
import QProductGrid from '@/components/QProductGrid.vue';
import QCategoryFilter from '@/components/QCategoryFilter.vue';
import QSearchArea from '@/components/QSearchArea.vue';
import QBanner from '@/components/QBanner.vue';
import QSectionTitle from '@/components/QSectionTitle.vue';
import InitialsAvatar from '@/components/InitialsAvatar.vue';
import { comunidadeService } from '@/services/comunidades';
import { vendedorService } from '@/services/vendedores';
import { produtoService } from '@/services/produtos';
import { useLocationStore } from '@/stores/location';
import { useCartStore } from '@/stores/cart';

// Correção para ícones do Leaflet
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
const cartStore = useCartStore();
const searchQuery = ref('');
const activeCategoryId = ref('todos');
const communities = ref<any[]>([]);
const brokenImages = reactive<Record<string, boolean>>({});
const nearbySellers = ref<any[]>([]);
const allProducts = ref<any[]>([]);
const loading = ref(true);
const selectedCommunity = ref<any>(null);

const mapContainer = ref<HTMLElement | null>(null);
let map: L.Map | null = null;

const categories = [
  { id: 'todos', name: 'Todos', icon: '🧺' },
  { id: 'frutas', name: 'Frutas', icon: '🍎' },
  { id: 'legumes', name: 'Legumes', icon: '🥦' },
  { id: 'doces', name: 'Doces', icon: '🍯' },
  { id: 'bolos', name: 'Bolos', icon: '🍰' },
  { id: 'artesanais', name: 'Artesanais', icon: '🏺' },
  { id: 'ovos', name: 'Ovos e Leite', icon: '🥚' },
];

onMounted(async () => {
  try {
    const [comunidadesData, vendedoresData, produtosData] = await Promise.all([
      comunidadeService.listarTodas(),
      vendedorService.listarTodos(),
      produtoService.listarBase()
    ]);
    communities.value = comunidadesData;
    allProducts.value = produtosData;

    // Busca detalhes de cada vendedor para ter acesso aos seus produtos reais
    const detailedSellers = await Promise.all(
      vendedoresData.map((v: any) => vendedorService.getPorId(v.id))
    );
    nearbySellers.value = detailedSellers;

    if (mapContainer.value) {
      map = L.map(mapContainer.value, {
        zoomControl: false,
        attributionControl: false,
        scrollWheelZoom: false 
      }).setView([-5.0919, -42.8034], 13);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

      communities.value.forEach(comm => {
        if (comm.latitude && comm.longitude) {
          const marker = L.marker([comm.latitude, comm.longitude]).addTo(map!);
          marker.bindPopup(`
            <div style="padding: 5px; font-family: 'Inter', sans-serif;">
              <b style="color: #01A66F;">${comm.nome}</b><br>
              <button onclick="window.location.href='/community/${comm.id}'" style="background:#01A66F; color:white; border:none; padding:4px 8px; border-radius:4px; margin-top:5px; cursor:pointer; width:100%; font-weight:bold;">VER PRODUTOS</button>
            </div>
          `);
        }
      });

      const markers = communities.value
        .filter(c => c.latitude && c.longitude)
        .map(c => [c.latitude, c.longitude] as L.LatLngExpression);
      if (markers.length > 0) map.fitBounds(L.latLngBounds(markers), { padding: [30, 30] });
    }
  } catch (error) {
    console.error('Erro ao carregar dados:', error);
  } finally {
    loading.value = false;
  }
});

onBeforeUnmount(() => { if (map) map.remove(); });

const mappedProducts = computed(() => {
  // Tenta extrair produtos reais dos vendedores para permitir adicionar ao carrinho
  const productsWithSellers: any[] = [];
  
  nearbySellers.value.forEach(seller => {
    if (seller.produtos_vendedores) {
      seller.produtos_vendedores.forEach((pv: any) => {
        productsWithSellers.push({
          id: pv.produto_id,
          produto_vendedor_id: pv.produto_vendedor_id,
          vendedor_id: seller.id,
          name: pv.produto_nome,
          producer: seller.nome_fantasia,
          price: new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(pv.preco),
          rawPrice: pv.preco,
          image: pv.imagem_url || 'https://via.placeholder.com/150',
          categoria: pv.categoria || 'outros'
        });
      });
    }
  });

  if (productsWithSellers.length === 0) {
    return allProducts.value.map(p => ({
      id: p.id,
      name: p.nome,
      producer: "Quitanda Local",
      price: "A consultar",
      image: p.imagem_url || 'https://via.placeholder.com/150',
      categoria: p.categoria
    }));
  }

  return productsWithSellers;
});

const handleAddToCart = (product: any) => {
  cartStore.addItem({
    produto_id: product.id,
    produto_vendedor_id: product.produto_vendedor_id,
    vendedor_id: product.vendedor_id,
    nome: product.name,
    preco: product.rawPrice,
    imagem_url: product.image
  });
};

const filteredProducts = computed(() => {
  let filtered = mappedProducts.value;
  if (activeCategoryId.value !== 'todos') filtered = filtered.filter(p => p.categoria === activeCategoryId.value);
  if (searchQuery.value) filtered = filtered.filter(p => p.name.toLowerCase().includes(searchQuery.value.toLowerCase()));
  return filtered;
});

const artesanais = computed(() => filteredProducts.value.filter(p => p.categoria === 'artesanais'));
const frutas = computed(() => filteredProducts.value.filter(p => p.categoria === 'frutas'));
const bolos = computed(() => filteredProducts.value.filter(p => p.categoria === 'bolos'));
const outros = computed(() => filteredProducts.value.filter(p => !['artesanais', 'frutas', 'bolos'].includes(p.categoria)));

const handleCategorySelect = (id: string) => { activeCategoryId.value = id; };
const goToCommunity = (id: string) => { router.push(`/community/${id}`); };
const goToProducer = (id: string) => { 
  if (id) router.push(`/producer/${id}`); 
};
</script>

<template>
  <div class="min-h-screen bg-white flex flex-col font-sans">
    <Header />

    <main class="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-1">
      
      <!-- Área de Pesquisa -->
      <QSearchArea v-model="searchQuery">
        <template #prefix>
          <Menu as="div" class="relative">
            <MenuButton class="flex items-center justify-between gap-4 px-6 py-3 bg-[#B2F5D1] rounded-lg text-[#01A66F] font-bold min-w-[200px] h-full hover:bg-[#a7f3d0] transition-colors focus:outline-none">
              <span class="truncate">{{ selectedCommunity ? selectedCommunity.nome : 'Comunidades' }}</span>
              <ChevronDown :size="18" />
            </MenuButton>
            
            <transition enter-active-class="transition duration-100 ease-out" enter-from-class="transform scale-95 opacity-0" enter-to-class="transform scale-100 opacity-100" leave-active-class="transition duration-75 ease-in" leave-from-class="transform scale-100 opacity-100" leave-to-class="transform scale-95 opacity-0">
              <MenuItems class="absolute left-0 mt-2 w-56 origin-top-left divide-y divide-gray-100 rounded-lg bg-white shadow-lg ring-1 ring-black/5 focus:outline-none z-50">
                <div class="px-1 py-1">
                  <MenuItem v-for="c in communities" :key="c.id" v-slot="{ active }">
                    <button
                      @click="goToCommunity(c.id)"
                      :class="[
                        active ? 'bg-[#01A66F] text-white' : 'text-gray-900',
                        'group flex w-full items-center rounded-md px-4 py-2 text-sm font-bold'
                      ]"
                    >
                      {{ c.nome }}
                    </button>
                  </MenuItem>
                </div>
              </MenuItems>
            </transition>
          </Menu>
        </template>
      </QSearchArea>

      <!-- Em Destaque -->
      <section class="mb-16 md:mb-20">
        <h2 class="text-xl md:text-2xl font-black text-center text-gray-900 mb-8 md:mb-12">Em Destaque</h2>
        <div class="flex flex-wrap justify-center gap-6 md:gap-12">
          <div 
            v-for="comm in communities" 
            :key="comm.id"
            @click="goToCommunity(comm.id)"
            class="flex flex-col items-center cursor-pointer group"
          >
            <div class="w-20 h-20 md:w-28 md:h-28 rounded-full mb-3 bg-[#E8F8F0] flex items-center justify-center overflow-hidden transition-all shadow-sm">
              <img
                v-if="comm.imagem_url && !brokenImages[comm.id]"
                :src="getImageUrl(comm.imagem_url)"
                @error="brokenImages[comm.id] = true"
                class="w-full h-full object-cover"
              />
              <InitialsAvatar v-else :name="comm.nome" text-class="text-3xl" bg-class="bg-transparent" />
            </div>
            <span class="text-[10px] md:text-xs font-black text-gray-900 uppercase text-center max-w-[100px] leading-tight group-hover:text-[#01A66F] transition-colors">{{ comm.nome }}</span>
          </div>
        </div>
      </section>

      <!-- Main Banner -->
      <section class="relative h-[250px] md:h-[350px] rounded-[32px] overflow-hidden mb-20 shadow-sm border border-gray-100 flex items-end">
        <img src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=1200&q=80" class="absolute inset-0 w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-t from-white/90 via-white/20 to-transparent"></div>
        <div class="relative z-10 w-full pb-8 px-6 text-center">
          <p class="text-[#01A66F] text-lg md:text-2xl font-black max-w-2xl mx-auto leading-tight">
            Aproximando saude e produtos de qualidade para você
          </p>
        </div>
      </section>

      <!-- Quem Somos -->
      <section id="quem-somos" class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
        <!-- Imagem / Colagem -->
        <div class="relative h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden shadow-lg group">
          <img src="https://images.unsplash.com/photo-1595113316349-9fa4eb24f884?w=800&q=80" alt="Produtor Local" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          <div class="absolute inset-0 bg-[#01A66F]/10"></div>
          
          <!-- Elemento flutuante de design -->
          <div class="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-white/50">
             <div class="flex items-center gap-4">
                <div class="bg-[#B2F5D1] w-12 h-12 flex items-center justify-center rounded-full text-[#01A66F] shrink-0">
                   <HeartHandshake :size="24" />
                </div>
                <div>
                  <p class="text-sm font-black text-gray-900">Apoiando famílias</p>
                  <p class="text-xs text-gray-500 font-semibold mt-0.5">Fortalecendo comunidades ativas</p>
                </div>
             </div>
          </div>
        </div>

        <!-- Conteúdo Textual -->
        <div>
          <div class="inline-block px-4 py-1.5 bg-gray-100 text-gray-600 font-bold text-[10px] uppercase tracking-widest rounded-full mb-6">
            Nossa História
          </div>
          
          <h2 class="text-3xl md:text-5xl font-black text-gray-900 leading-[1.1] tracking-tight mb-6">
            Conectando quem <span class="text-[#01A66F]">planta</span> direto a quem <span class="text-[#01A66F]">consome.</span>
          </h2>
          
          <p class="text-gray-500 text-base md:text-lg leading-relaxed mb-10 font-medium">
            Nascemos do desejo de valorizar o pequeno produtor e levar alimento de verdade para a sua mesa. Na Quitanda, eliminamos os atravessadores, garantindo que o valor justo chegue a quem realmente cultiva a terra.
          </p>

          <div class="space-y-6">
            <div class="flex items-start gap-4">
               <div class="bg-gray-50 p-3 rounded-2xl text-[#01A66F] border border-gray-100 shrink-0">
                  <Sprout :size="22" />
               </div>
               <div>
                  <h4 class="text-base font-black text-gray-900">100% Fresco e Natural</h4>
                  <p class="text-sm text-gray-500 mt-1">Alimentos colhidos no dia, direto da horta comunitária.</p>
               </div>
            </div>
            
            <div class="flex items-start gap-4">
               <div class="bg-gray-50 p-3 rounded-2xl text-[#01A66F] border border-gray-100 shrink-0">
                  <Handshake :size="22" />
               </div>
               <div>
                  <h4 class="text-base font-black text-gray-900">Comércio Justo</h4>
                  <p class="text-sm text-gray-500 mt-1">O valor da sua compra fortalece a economia da comunidade.</p>
               </div>
            </div>

            <div class="flex items-start gap-4">
               <div class="bg-gray-50 p-3 rounded-2xl text-[#01A66F] border border-gray-100 shrink-0">
                  <Leaf :size="22" />
               </div>
               <div>
                  <h4 class="text-base font-black text-gray-900">Produção Sustentável</h4>
                  <p class="text-sm text-gray-500 mt-1">Respeito ao meio ambiente e práticas de agroecologia.</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Melhores Produtos -->
      <section class="mb-20">
        <h2 class="text-xl md:text-2xl font-black text-gray-900 mb-1">Melhores Produtos</h2>
        <p class="text-gray-500 text-xs mb-12">Veja produtos caseiros e saborosos pertinho de você</p>

        <div v-if="artesanais.length > 0" class="mb-16">
          <h3 class="text-center text-sm md:text-base font-black text-gray-900 mb-8">Artesanais</h3>
          <QProductGrid :products="artesanais" @add-to-cart="handleAddToCart" />
        </div>
        
        <div v-if="bolos.length > 0" class="mb-16">
          <h3 class="text-center text-sm md:text-base font-black text-gray-900 mb-8">Bolos</h3>
          <QProductGrid :products="bolos" @add-to-cart="handleAddToCart" />
        </div>

        <div v-if="frutas.length > 0" class="mb-16">
          <h3 class="text-center text-sm md:text-base font-black text-gray-900 mb-8">Frutas da Estação</h3>
          <QProductGrid :products="frutas" @add-to-cart="handleAddToCart" />
        </div>

        <div v-if="outros.length > 0" class="mb-16">
          <h3 class="text-center text-sm md:text-base font-black text-gray-900 mb-8">Variedades</h3>
          <QProductGrid :products="outros" @add-to-cart="handleAddToCart" />
        </div>
      </section>

      <!-- Bottom: Mapa e Vendedores -->
      <section id="vendedores" class="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 mb-20">
        <div>
          <h2 class="text-xl md:text-2xl font-black text-gray-900 mb-6">Ver no Mapa</h2>
          <div class="h-[250px] md:h-[300px] bg-gray-50 rounded-3xl overflow-hidden border border-gray-100 shadow-sm relative group cursor-pointer" @click="router.push('/map')">
             <div ref="mapContainer" class="absolute inset-0 z-0"></div>
          </div>
        </div>

        <div>
          <h2 class="text-xl md:text-2xl font-black text-gray-900 mb-6">Vendedores Perto de Você</h2>
          <div v-if="loading" class="grid grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
             <div v-for="i in 4" :key="i" class="aspect-square bg-gray-100 animate-pulse rounded-2xl"></div>
          </div>
          <div v-else class="grid grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
            <QProducerCard 
              v-for="seller in nearbySellers.slice(0, 8)" 
              :key="seller.id" 
              :name="seller.nome_fantasia"
              :image="getImageUrl(seller.imagem_url)"
              @click="goToProducer(seller.id)"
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
:deep(h1), :deep(h2), :deep(h3), span { font-family: 'Inter', sans-serif; }
</style>
