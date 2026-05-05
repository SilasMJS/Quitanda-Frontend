<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import { SlidersHorizontal, MapPin, ShoppingCart, Info, Users } from 'lucide-vue-next';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import QProducerCard from '@/components/QProducerCard.vue';
import QSectionTitle from '@/components/QSectionTitle.vue';
import QBanner from '@/components/QBanner.vue';
import QCategoryFilter from '@/components/QCategoryFilter.vue';
import { comunidadeService } from '@/services/comunidades';
import { useCartStore } from '@/stores/cart';

const route = useRoute();
const cartStore = useCartStore();
const community = ref<any>(null);
const catalog = ref<any[]>([]);
const loading = ref(true);
const activeCategoryId = ref('todos');

const handleAddToCart = (product: any) => {
  cartStore.addItem({
    ...product,
    vendedor_id: product.produtos_vendedores?.[0]?.vendedor_id,
    preco: product.produtos_vendedores?.[0]?.preco,
    imagem_url: product.produtos_vendedores?.[0]?.imagem_url
  });
};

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
  const id = route.params.id as string;
  try {
    const [commData, catalogData] = await Promise.all([
      comunidadeService.getPorId(id),
      comunidadeService.listarCatalogo(id)
    ]);
    community.value = commData;
    catalog.value = catalogData;
  } catch (error) {
    console.error('Erro ao carregar vitrine:', error);
  } finally {
    loading.value = false;
  }
});

const filteredCatalog = computed(() => {
  if (activeCategoryId.value === 'todos') return catalog.value;
  return catalog.value.filter(item => item.categoria === activeCategoryId.value);
});

const formatPrice = (value: number) => {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
};

const handleCategorySelect = (id: string) => {
  activeCategoryId.value = id;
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
            :src="community?.imagem_url || 'https://images.unsplash.com/photo-1595113316349-9fa4eb24f884?w=1200'" 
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
             <div class="aspect-square bg-gray-200 rounded-3xl overflow-hidden mb-6 grayscale contrast-125">
                <img 
                  :src="'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=400&q=80'" 
                  class="w-full h-full object-cover"
                />
             </div>
             <p class="text-sm text-gray-500 font-medium">
               {{ community?.endereco?.rua }}, {{ community?.endereco?.numero }}<br/>
               {{ community?.endereco?.bairro }} - {{ community?.endereco?.cidade }}/{{ community?.endereco?.estado }}
             </p>
          </div>
        </section>

        <!-- Filtro de Categorias -->
        <section class="mb-12">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <h3 class="text-2xl font-black text-gray-800 uppercase tracking-tighter">Vitrine Digital</h3>
            <div class="flex items-center gap-2 text-sm font-bold text-[#01A66F] bg-[#B2F5D1] px-4 py-2 rounded-full">
              <SlidersHorizontal :size="16" />
              FILTRAR RESULTADOS
            </div>
          </div>
          
          <QCategoryFilter 
            :categories="categories" 
            :activeCategory="activeCategoryId"
            @select="handleCategorySelect"
          />
        </section>

        <!-- Catálogo de Produtos -->
        <section class="mb-20">
          <div v-if="filteredCatalog.length === 0" class="text-center py-32 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
             <span class="text-5xl mb-6 block">🍃</span>
             <p class="text-gray-400 font-bold text-xl uppercase tracking-widest">Nenhum produto encontrado</p>
          </div>

          <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div v-for="item in filteredCatalog" :key="item.produto_id" class="group bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div class="relative h-64 overflow-hidden">
                <img :src="item.produtos_vendedores[0]?.imagem_url || 'https://via.placeholder.com/400'" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div class="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black text-[#01A66F] uppercase tracking-tighter shadow-sm">
                  {{ item.categoria }}
                </div>
              </div>
              <div class="p-8">
                <p class="text-[10px] text-gray-400 uppercase font-black tracking-[0.2em] mb-2">Produzido localmente</p>
                <h3 class="font-black text-gray-800 text-xl mb-2 leading-tight">{{ item.nome }}</h3>
                <p class="text-sm text-gray-500 mb-6 line-clamp-2 font-medium">{{ item.descricao }}</p>
                
                <div class="flex items-center justify-between pt-4 border-t border-gray-50">
                  <div>
                    <p class="text-[10px] text-gray-400 uppercase font-bold">Unidade</p>
                    <p class="text-[#01A66F] font-black text-2xl">{{ formatPrice(item.produtos_vendedores[0]?.preco) }}</p>
                  </div>
                  <button 
                    @click="handleAddToCart(item)"
                    class="bg-[#0A2A1F] text-white w-12 h-12 rounded-2xl flex items-center justify-center hover:bg-black transition-all shadow-lg active:scale-95"
                  >
                    <ShoppingCart :size="20" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Seção de Produtores (Quem faz a comunidade) -->
        <section v-if="community?.vendedores?.length > 0" class="mb-20">
           <div class="flex items-center gap-3 mb-10">
             <div class="bg-[#B2F5D1] p-3 rounded-2xl text-[#01A66F]">
               <Users :size="24" />
             </div>
             <h3 class="text-2xl font-black text-gray-800 uppercase tracking-tighter">Nossos Produtores</h3>
           </div>
           
           <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              <div v-for="seller in community.vendedores" :key="seller.id" class="flex flex-col items-center group cursor-pointer">
                 <div class="w-20 h-24 md:w-28 md:h-32 rounded-[2rem] overflow-hidden mb-3 border-4 border-transparent group-hover:border-[#B2F5D1] transition-all shadow-md">
                    <img :src="seller.imagem_url || 'https://via.placeholder.com/150'" class="w-full h-full object-cover" />
                 </div>
                 <span class="text-xs font-black text-gray-700 text-center uppercase tracking-tighter leading-tight">{{ seller.nome_fantasia }}</span>
              </div>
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
