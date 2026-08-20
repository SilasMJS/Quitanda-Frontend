<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { MapPin, Plus, Clock, ShoppingCart, Store, ChevronLeft } from 'lucide-vue-next';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import QSectionTitle from '@/components/QSectionTitle.vue';
import QActivityCard from '@/components/QActivityCard.vue';
import { vendedorService } from '@/services/vendedores';
import { postagemService } from '@/services/postagens';
import { useCartStore } from '@/stores/cart';

const route = useRoute();
const router = useRouter();
const cartStore = useCartStore();
const seller = ref<any>(null);
const activities = ref<any[]>([]);
const loading = ref(true);
const activeCategory = ref('Todos');

const handleAddToCart = (product: any) => {
  cartStore.addItem({
    produto_id: product.produto_id,
    produto_vendedor_id: product.produto_vendedor_id,
    nome: product.produto_nome,
    vendedor_id: seller.value.id,
    preco: product.preco,
    imagem_url: product.imagem_url,
    quantidade: 1
  });
};

onMounted(async () => {
  const id = route.params.id as string;
  try {
    const [sellerData, postsData] = await Promise.all([
      vendedorService.getPorId(id),
      postagemService.listarTodas()
    ]);
    
    seller.value = sellerData;
    
    activities.value = postsData.filter((p: any) => 
      p.usuario_nome === sellerData.nome_fantasia || 
      p.vendedor_id === id
    );
  } catch (error) {
    console.error('Erro ao carregar vendedor:', error);
  } finally {
    loading.value = false;
  }
});

const categories = computed(() => {
  if (!seller.value?.produtos_vendedores) return ['Todos'];
  const cats = new Set<string>(seller.value.produtos_vendedores.map((p: any) => p.status === 'disponivel' ? 'Disponíveis' : 'Esgotados'));
  return ['Todos', ...Array.from(cats)];
});

const filteredProducts = computed(() => {
  if (!seller.value?.produtos_vendedores) return [];
  if (activeCategory.value === 'Todos') return seller.value.produtos_vendedores;
  if (activeCategory.value === 'Disponíveis') return seller.value.produtos_vendedores.filter((p: any) => p.status === 'disponivel');
  return seller.value.produtos_vendedores.filter((p: any) => p.status !== 'disponivel');
});

const formatPrice = (value: number) => {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
};

const getDiaSemana = (dia: number) => {
  const dias = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  return dias[dia] || 'Dia';
};
</script>

<template>
  <div class="min-h-screen bg-white flex flex-col font-sans">
    <Header />

    <main class="w-full flex-1 pb-20">
      <div v-if="loading" class="flex justify-center items-center h-[60vh]">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-[#01A66F]"></div>
      </div>

      <template v-else-if="seller">
        
        <!-- Hero Banner Overlapping -->
        <section class="relative">
          <div class="h-[300px] md:h-[400px] w-full relative">
            <img :src="seller.imagem_url || 'https://images.unsplash.com/photo-1595113316349-9fa4eb24f884?auto=format&fit=crop&w=1200&q=80'" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60"></div>
            
            <button @click="router.back()" class="absolute top-8 left-4 sm:left-8 bg-white/20 backdrop-blur-md p-3 rounded-full text-white hover:bg-white/40 transition-colors z-10">
              <ChevronLeft :size="24" />
            </button>
          </div>

          <!-- Seller Info Card (Floating) -->
          <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative -mt-24 md:-mt-32 z-10 mb-16">
            <div class="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl border border-gray-100 flex flex-col md:flex-row items-center md:items-start gap-8">
              
              <div class="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white shadow-xl overflow-hidden shrink-0 -mt-20 md:-mt-24 bg-gray-100 flex items-center justify-center">
                 <img v-if="seller.imagem_url" :src="seller.imagem_url" class="w-full h-full object-cover" />
                 <Store v-else :size="40" class="text-gray-300" />
              </div>
              
              <div class="flex-1 text-center md:text-left">
                <div class="inline-flex items-center gap-2 bg-[#B2F5D1] text-[#01A66F] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-4">
                  <MapPin :size="14" />
                  Atende em {{ seller.comunidade_nome || 'Local' }}
                </div>
                <h1 class="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-4">{{ seller.nome_fantasia }}</h1>
                <p class="text-gray-500 font-medium leading-relaxed max-w-2xl text-sm md:text-base">
                  {{ seller.descricao || 'Este produtor ainda não adicionou uma descrição, mas garante produtos frescos e de qualidade para sua mesa.' }}
                </p>
                
                <div v-if="seller.horarios_funcionamento?.length > 0" class="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-6">
                  <div class="flex items-center gap-2 text-gray-400 font-bold text-xs uppercase tracking-widest mr-2">
                    <Clock :size="16" /> Horários
                  </div>
                  <span v-for="h in seller.horarios_funcionamento.slice(0, 3)" :key="h.id" class="bg-gray-50 border border-gray-100 px-4 py-2 rounded-2xl text-xs font-bold text-gray-600">
                    {{ getDiaSemana(h.dia_semana) }}: {{ h.todo_tempo ? '24h' : h.hora_inicio + ' às ' + h.hora_fim }}
                  </span>
                </div>
              </div>

            </div>
          </div>
        </section>

        <!-- Main Content Wrapper -->
        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <!-- Categorias e Produtos -->
          <section class="mb-24">
            <div class="flex items-center justify-between mb-8">
              <h2 class="text-2xl md:text-3xl font-black text-gray-900">Catálogo</h2>
              
              <!-- Filtros (Pills) -->
              <div class="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                <button 
                  v-for="cat in categories" 
                  :key="cat"
                  @click="activeCategory = cat"
                  :class="[
                    'px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap border',
                    activeCategory === cat 
                      ? 'bg-[#01A66F] text-white border-[#01A66F] shadow-lg shadow-[#01A66F]/20' 
                      : 'bg-white text-gray-400 border-gray-200 hover:border-[#01A66F] hover:text-[#01A66F]'
                  ]"
                >
                  {{ cat }}
                </button>
              </div>
            </div>

            <!-- Grid de Produtos -->
            <div v-if="filteredProducts.length === 0" class="text-center py-20 bg-gray-50 rounded-[3rem] border border-dashed border-gray-200">
              <ShoppingCart :size="48" class="mx-auto text-gray-300 mb-4" />
              <p class="text-gray-400 font-bold uppercase tracking-widest">Nenhum produto disponível</p>
            </div>
            
            <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              <div 
                v-for="product in filteredProducts" 
                :key="product.produto_vendedor_id"
                class="bg-white rounded-[2rem] p-4 pr-6 flex items-center gap-5 shadow-sm border border-gray-100 hover:shadow-xl hover:border-[#01A66F]/30 transition-all group"
              >
                <div class="w-24 h-24 md:w-28 md:h-28 bg-gray-50 rounded-[1.5rem] overflow-hidden shrink-0 relative">
                  <img :src="product.imagem_url || 'https://via.placeholder.com/150'" :alt="product.produto_nome" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div class="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors"></div>
                </div>
                
                <div class="flex-1 min-w-0 py-2">
                  <p class="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{{ product.tipo_unidade }}</p>
                  <h4 class="font-black text-gray-900 text-lg md:text-xl truncate mb-1">{{ product.produto_nome }}</h4>
                  <p class="font-black text-[#01A66F] text-xl md:text-2xl mt-2">{{ formatPrice(product.preco) }}</p>
                </div>
                
                <button 
                  @click="handleAddToCart(product)"
                  :disabled="product.status !== 'disponivel'"
                  :class="[
                    'w-14 h-14 rounded-2xl flex items-center justify-center transition-all shrink-0',
                    product.status === 'disponivel' 
                      ? 'bg-gray-900 text-white hover:bg-[#01A66F] hover:shadow-lg hover:shadow-[#01A66F]/30 active:scale-95' 
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  ]"
                >
                  <Plus v-if="product.status === 'disponivel'" :size="24" />
                  <span v-else class="text-[9px] font-black uppercase">Esg.</span>
                </button>
              </div>
            </div>
          </section>

          <!-- Postagens / Atividades -->
          <section class="mb-12">
            <div class="flex items-center gap-3 mb-8">
               <h2 class="text-2xl md:text-3xl font-black text-gray-900">Vida no Campo</h2>
               <div class="h-1 flex-1 bg-gray-100 rounded-full ml-4"></div>
            </div>
            
            <div v-if="activities.length === 0" class="text-center py-16 bg-gray-50 rounded-[3rem] border border-dashed border-gray-200">
               <p class="text-gray-400 font-bold uppercase tracking-widest">Nenhuma atualização recente</p>
            </div>
            <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <QActivityCard 
                v-for="act in activities" 
                :key="act.id" 
                :date="new Date(act.criado_em).toLocaleDateString('pt-BR')"
                :author="act.usuario_nome"
                :text="act.legenda"
                :image="act.imagem_url"
              />
            </div>
          </section>

        </div>
      </template>

      <div v-else class="text-center py-32">
         <h2 class="text-3xl font-black text-gray-900 mb-4">Produtor não encontrado</h2>
         <p class="text-gray-500 font-medium mb-8">Parece que essa quitanda fechou ou mudou de endereço.</p>
         <button @click="router.push('/')" class="bg-[#01A66F] text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-[#008f5d] transition-colors shadow-xl">
           Voltar ao Início
         </button>
      </div>
    </main>

    <Footer />
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap');

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
:deep(h1), :deep(h2), :deep(h3), span, p, button, a {
  font-family: 'Inter', sans-serif;
}
</style>
