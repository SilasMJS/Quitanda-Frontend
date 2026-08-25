<script setup lang="ts">
import api, { getImageUrl } from '@/services/api';
import { reactive, ref, onMounted, computed, onBeforeUnmount } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Search, MapPin, Info, Users, ChevronRight } from 'lucide-vue-next';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import QProducerCard from '@/components/QProducerCard.vue';
import QProductCard from '@/components/QProductCard.vue';
import InitialsAvatar from '@/components/InitialsAvatar.vue';
import QCategoryFilter from '@/components/QCategoryFilter.vue';
import { comunidadeService } from '@/services/comunidades';
import { useCartStore } from '@/stores/cart';
import { useToastStore } from '@/stores/toast';

const route = useRoute();
const router = useRouter();
const cartStore = useCartStore();
const toastStore = useToastStore();
const community = ref<any>(null);
const bannerBroken = ref(false);
const brokenSellerImages = reactive<Record<string, boolean>>({});
const catalog = ref<any[]>([]);
const loading = ref(true);
const activeCategoryId = ref('todos');
const searchQuery = ref('');
const mapContainer = ref<HTMLElement | null>(null);
const categories = ref<{ id: string; name: string; icon: string }[]>([
  { id: 'todos', name: 'Todos', icon: '🧺' },
]);

const PREVIEW_LIMIT = 6;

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

let map: L.Map | null = null;

const handleAddToCart = (produto: any) => {
  cartStore.addItem({
    produto_id: produto.produto_id,
    produto_vendedor_id: produto.produto_vendedor_id,
    vendedor_id: produto.vendedor_id,
    nome: produto.nome,
    preco: produto.preco,
    imagem_url: produto.imagem_url,
    vendedor_nome: produto.vendedor_nome
  });
  toastStore.success(`${produto.nome} adicionado à sacola!`);
};

onMounted(async () => {
  const id = route.params.id as string;
  try {
    const [commData, catalogData, categoriasData] = await Promise.all([
      comunidadeService.getPorId(id),
      comunidadeService.listarCatalogo(id),
      api.get('/categorias').then(res => res.data).catch(() => [])
    ]);
    community.value = commData;
    catalog.value = catalogData;
    categories.value = [
      { id: 'todos', name: 'Todos', icon: '🧺' },
      ...categoriasData.map((c: any) => ({ id: c.id, name: c.nome, icon: c.icone || '🥕' })),
    ];

    // Inicializa o mapa se as coordenadas existirem no endereço
    if (commData.endereco?.latitude && commData.endereco?.longitude) {
      setTimeout(() => {
        if (mapContainer.value) {
          map = L.map(mapContainer.value, {
            zoomControl: false,
            attributionControl: false,
            scrollWheelZoom: false
          }).setView([commData.endereco.latitude, commData.endereco.longitude], 15);

          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
          
          L.marker([commData.endereco.latitude, commData.endereco.longitude], { icon: DefaultIcon })
            .addTo(map)
            .bindPopup(`<b>${commData.nome}</b>`)
            .openPopup();
        }
      }, 300);
    }
  } catch (error) {
    console.error('Erro ao carregar vitrine:', error);
  } finally {
    loading.value = false;
  }
});

onBeforeUnmount(() => {
  if (map) {
    map.remove();
    map = null;
  }
});

// Achata o catálogo (agrupado por produto base) em uma lista de ofertas
// individuais por vendedor, que é a unidade que a vitrine exibe.
const flatProducts = computed(() => {
  const flat: any[] = [];
  for (const item of catalog.value) {
    for (const pv of item.produtos_vendedores || []) {
      flat.push({
        produto_id: item.produto_id,
        nome: item.nome,
        categoria_id: item.categoria_id,
        produto_vendedor_id: pv.produto_vendedor_id,
        vendedor_id: pv.vendedor_id,
        vendedor_nome: pv.vendedor_nome,
        preco: pv.preco,
        imagem_url: pv.imagem_url,
      });
    }
  }
  return flat;
});

const filteredProducts = computed(() => {
  let list = flatProducts.value;
  if (activeCategoryId.value !== 'todos') {
    list = list.filter(p => p.categoria_id === activeCategoryId.value);
  }
  const query = searchQuery.value.trim().toLowerCase();
  if (query) {
    list = list.filter(p =>
      p.nome.toLowerCase().includes(query) || p.vendedor_nome.toLowerCase().includes(query)
    );
  }
  return list;
});

// Uma "banca" por vendedor, com prévia dos produtos e link pra vitrine
// completa quando ele tem mais do que cabe na prévia — assim nenhum
// produto fica escondido, só fica em outra página quando é MUITO produto.
const vendorSections = computed(() => {
  const sellers = community.value?.vendedores || [];
  const grouped = new Map<string, any[]>();
  for (const p of filteredProducts.value) {
    if (!grouped.has(p.vendedor_id)) grouped.set(p.vendedor_id, []);
    grouped.get(p.vendedor_id)!.push(p);
  }
  return sellers
    .map((seller: any) => {
      const products = grouped.get(seller.id) || [];
      return {
        seller,
        products: products.slice(0, PREVIEW_LIMIT),
        total: products.length,
        hasMore: products.length > PREVIEW_LIMIT,
      };
    })
    .filter((section: any) => section.products.length > 0);
});

// Vendedores da comunidade que ainda não têm nenhum produto no catálogo -
// continuam visíveis (ninguém some da comunidade), só não ganham uma
// seção de vitrine própria.
const emptySellers = computed(() => {
  const sellers = community.value?.vendedores || [];
  const comProdutos = new Set(flatProducts.value.map(p => p.vendedor_id));
  return sellers.filter((s: any) => !comProdutos.has(s.id));
});

const formatPrice = (value: number) => {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
};

const handleCategorySelect = (id: string) => {
  activeCategoryId.value = id;
};

const goToProducer = (id: string) => {
  if (id) router.push(`/producer/${id}`);
};
</script>

<template>
  <div class="min-h-screen bg-white flex flex-col font-sans">
    <Header />

    <main class="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-20 flex-1">
      <div v-if="loading" class="flex justify-center items-center h-64">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-[#01A66F]"></div>
      </div>

      <template v-else>
        <!-- Nome e Localidade -->
        <section class="mt-8 mb-6">
          <h1 class="text-3xl md:text-4xl font-black text-gray-900 mb-2">{{ community?.nome }}</h1>
          <div class="flex items-center gap-2 text-[#01A66F] font-bold text-sm uppercase tracking-wider">
            <MapPin :size="16" />
            <span>{{ community?.endereco?.bairro || 'Localidade não informada' }}, {{ community?.endereco?.cidade }}</span>
          </div>
        </section>

        <!-- Banner Principal -->
        <section class="relative h-[300px] md:h-[450px] rounded-[2.5rem] overflow-hidden mb-12 shadow-2xl">
          <img
            :src="bannerBroken || !community?.imagem_url ? 'https://images.unsplash.com/photo-1595113316349-9fa4eb24f884?w=1200' : getImageUrl(community.imagem_url)"
            @error="bannerBroken = true"
            class="w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-8 md:p-12">
            <div class="max-w-2xl">
              <span class="bg-[#01A66F] text-white px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4 inline-block">Comunidade Ativa</span>
              <h2 class="text-white text-2xl md:text-4xl font-bold leading-tight">
                {{ community?.descricao_curta }}
              </h2>
            </div>
          </div>
        </section>

        <!-- Sobre a Comunidade -->
        <section class="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20 items-start">
          <div class="lg:col-span-2">
             <div class="flex items-center gap-3 mb-6">
               <div class="bg-[#B2F5D1] p-3 rounded-2xl text-[#01A66F]">
                 <Info :size="24" />
               </div>
               <h3 class="text-2xl font-black text-gray-800">Nossa História</h3>
             </div>
             <p class="text-gray-600 text-lg leading-relaxed mb-8 italic">
               "{{ community?.descricao_longa || 'Esta comunidade dedica-se ao cultivo de alimentos saudáveis e ao fortalecimento da economia local através da agricultura familiar sustentável.' }}"
             </p>
             
             <!-- Stats Fictícios Baseados no Layout -->
             <div class="flex flex-wrap gap-4">
                <div class="bg-gray-50 border border-gray-100 rounded-3xl p-6 flex-1 min-w-[200px]">
                   <p class="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Produtores</p>
                   <p class="text-3xl font-black text-[#01A66F]">{{ community?.vendedores?.length || 0 }}</p>
                </div>
                <div class="bg-gray-50 border border-gray-100 rounded-3xl p-6 flex-1 min-w-[200px]">
                   <p class="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Produtos Ativos</p>
                   <p class="text-3xl font-black text-[#01A66F]">{{ catalog.length }}</p>
                </div>
             </div>
          </div>

          <!-- Mini Mapa / Localização -->
          <div class="bg-gray-50 rounded-[2.5rem] p-8 border border-gray-100">
             <h4 class="font-bold text-gray-800 mb-4 flex items-center gap-2">
               <MapPin :size="18" class="text-[#01A66F]" /> Onde estamos
             </h4>
             <div class="aspect-square bg-gray-200 rounded-3xl overflow-hidden mb-6 relative border border-gray-100 shadow-inner">
                <div ref="mapContainer" class="absolute inset-0 z-0"></div>
             </div>
             <p class="text-sm text-gray-500 font-medium">
               {{ community?.endereco?.rua }}, {{ community?.endereco?.numero }}<br/>
               {{ community?.endereco?.bairro }} - {{ community?.endereco?.cidade }}/{{ community?.endereco?.estado }}
             </p>
          </div>
        </section>

        <!-- Filtro de Categorias + Busca -->
        <section class="mb-12">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <h3 class="text-2xl font-black text-gray-800 uppercase tracking-tighter">Vitrine Digital</h3>
            <div class="relative w-full md:w-80">
              <Search :size="18" class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Buscar produto ou produtor..."
                class="w-full pl-11 pr-4 py-3 rounded-2xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-[#01A66F] outline-none text-sm font-medium transition-colors"
              />
            </div>
          </div>

          <QCategoryFilter
            v-if="categories.length > 1"
            :categories="categories"
            :activeCategory="activeCategoryId"
            @select="handleCategorySelect"
          />
        </section>

        <!-- Vitrine: uma banca por vendedor -->
        <section class="mb-20">
          <div v-if="vendorSections.length === 0" class="text-center py-32 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
             <span class="text-5xl mb-6 block">🍃</span>
             <p class="text-gray-400 font-bold text-xl uppercase tracking-widest">Nenhum produto encontrado</p>
          </div>

          <div v-else class="space-y-16">
            <div v-for="section in vendorSections" :key="section.seller.id">
              <div class="flex items-center justify-between gap-4 mb-6 pb-4 border-b-2 border-gray-100">
                <button @click="goToProducer(section.seller.id)" class="flex items-center gap-4 group text-left min-w-0">
                  <div class="w-14 h-14 rounded-2xl overflow-hidden shrink-0 border-2 border-[#B2F5D1]">
                     <img
                       v-if="section.seller.imagem_url && !brokenSellerImages[section.seller.id]"
                       :src="getImageUrl(section.seller.imagem_url)"
                       @error="brokenSellerImages[section.seller.id] = true"
                       class="w-full h-full object-cover"
                     />
                     <InitialsAvatar v-else :name="section.seller.nome_fantasia" text-class="text-lg" />
                  </div>
                  <div class="min-w-0">
                    <p class="text-[10px] font-black uppercase tracking-widest text-gray-400">Banca de</p>
                    <h4 class="text-lg font-black text-gray-900 group-hover:text-[#01A66F] transition-colors truncate">{{ section.seller.nome_fantasia }}</h4>
                  </div>
                </button>
                <button
                  v-if="section.hasMore"
                  @click="goToProducer(section.seller.id)"
                  class="shrink-0 text-xs font-black text-[#01A66F] uppercase tracking-widest flex items-center gap-1 hover:underline"
                >
                  Ver vitrine completa ({{ section.total }}) <ChevronRight :size="14" />
                </button>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
                <QProductCard
                  v-for="p in section.products"
                  :key="p.produto_vendedor_id"
                  :name="p.nome"
                  :producer="section.seller.nome_fantasia"
                  :price="formatPrice(p.preco)"
                  :image="getImageUrl(p.imagem_url)"
                  @add="handleAddToCart(p)"
                  class="hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                />
              </div>
            </div>
          </div>
        </section>

        <!-- Produtores da comunidade que ainda não têm produtos na vitrine -->
        <section v-if="emptySellers.length > 0" class="mb-20">
           <div class="flex items-center gap-3 mb-10">
             <div class="bg-[#B2F5D1] p-3 rounded-2xl text-[#01A66F]">
               <Users :size="24" />
             </div>
             <h3 class="text-2xl font-black text-gray-800 uppercase tracking-tighter">Outros Produtores da Comunidade</h3>
           </div>

           <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
              <QProducerCard
                v-for="seller in emptySellers"
                :key="seller.id"
                :name="seller.nome_fantasia"
                :image="getImageUrl(seller.imagem_url)"
                @click="goToProducer(seller.id)"
              />
           </div>
        </section>
      </template>
    </main>

    <Footer />
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap');

:deep(h1), :deep(h2), :deep(h3), :deep(h4), span {
  font-family: 'Inter', sans-serif;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;  
  overflow: hidden;
}
</style>
