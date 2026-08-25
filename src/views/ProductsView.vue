<script setup lang="ts">
import api, { getImageUrl } from '@/services/api';
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { ShoppingBasket, Search, Filter } from 'lucide-vue-next';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import QProductCard from '@/components/QProductCard.vue';
import { produtoService } from '@/services/produtos';
import { useCartStore } from '@/stores/cart';
import { useToastStore } from '@/stores/toast';

const router = useRouter();
const cartStore = useCartStore();
const toastStore = useToastStore();
const catalog = ref<any[]>([]);
const categories = ref<{ id: string; name: string; icon: string }[]>([
  { id: 'todas', name: 'Todas', icon: '🧺' },
]);
const loading = ref(true);
const searchQuery = ref('');
const activeCategoryId = ref('todas');

onMounted(async () => {
  try {
    const [catalogData, categoriasData] = await Promise.all([
      produtoService.listarTodos(),
      api.get('/categorias').then(res => res.data).catch(() => [])
    ]);
    catalog.value = catalogData;
    categories.value = [
      { id: 'todas', name: 'Todas', icon: '🧺' },
      ...categoriasData.map((c: any) => ({ id: c.id, name: c.nome, icon: c.icone || '🥕' })),
    ];
  } catch (error) {
    console.error('Erro ao buscar produtos:', error);
  } finally {
    loading.value = false;
  }
});

// Achata o catálogo (agrupado por produto base) em uma oferta por vendedor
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
  if (activeCategoryId.value !== 'todas') {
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

const formatPrice = (value: number) => {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
};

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
</script>

<template>
  <div class="min-h-screen bg-gray-50 flex flex-col font-sans">
    <Header />

    <section class="bg-[#F0FAF5] pt-16 pb-20 px-4 sm:px-6 lg:px-8 border-b border-[#E8F8F0] relative overflow-hidden">
      <div class="absolute inset-0 opacity-40" style="background-image: radial-gradient(#01A66F 1px, transparent 1px); background-size: 40px 40px;"></div>
      <div class="absolute top-0 left-0 w-80 h-80 bg-[#B2F5D1]/40 rounded-full blur-[80px] -translate-y-1/2 -translate-x-1/2"></div>

      <div class="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 relative z-10">
        <div class="flex-1 text-center md:text-left">
          <div class="inline-flex items-center gap-2 bg-white text-[#01A66F] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-6 border border-[#B2F5D1] shadow-sm">
            <ShoppingBasket :size="14" /> Vitrine de Produtos
          </div>
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight mb-6 leading-[1.1]">
            Todos os produtos <br class="hidden md:block"/> da plataforma
          </h1>
          <p class="text-gray-600 font-medium text-base md:text-lg max-w-xl mx-auto md:mx-0">
            Frutas, verduras, doces e artesanato de todos os produtores das comunidades de Teresina, num lugar só.
          </p>
        </div>
      </div>
    </section>

    <main class="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex-1 py-10 relative z-20">

      <div class="bg-white rounded-[2rem] p-4 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-4 mb-12">
        <div class="relative w-full md:flex-1 h-12">
           <Search :size="20" class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
           <input
             v-model="searchQuery"
             type="text"
             placeholder="Buscar produto ou vendedor..."
             class="w-full h-full bg-gray-50 rounded-xl pl-12 pr-4 text-sm font-bold text-gray-900 border border-gray-100 focus:outline-none focus:border-[#01A66F] focus:bg-white transition-colors placeholder:font-medium"
           >
        </div>

        <div class="hidden md:flex items-center gap-2 bg-gray-50 px-2 py-2 rounded-xl h-12 border border-gray-100 shrink-0 overflow-x-auto scrollbar-hide max-w-[50%]">
           <div class="text-xs font-black text-gray-400 uppercase tracking-widest px-3 shrink-0 flex items-center gap-1">
             <Filter :size="14" /> Filtrar:
           </div>
           <button
             v-for="cat in categories" :key="cat.id"
             @click="activeCategoryId = cat.id"
             :class="['px-4 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 whitespace-nowrap', activeCategoryId === cat.id ? 'bg-[#01A66F] text-white shadow-md' : 'text-gray-500 hover:bg-white hover:shadow-sm']"
           >
             {{ cat.name }}
           </button>
        </div>

        <div class="md:hidden w-full h-12 relative">
          <Filter :size="16" class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <select
            v-model="activeCategoryId"
            class="w-full h-full bg-gray-50 rounded-xl pl-10 pr-4 text-sm font-bold text-gray-900 border border-gray-100 focus:outline-none focus:border-[#01A66F]"
          >
             <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
          </select>
        </div>
      </div>

      <div v-if="loading" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <div v-for="i in 8" :key="i" class="aspect-[4/5] bg-gray-200 animate-pulse rounded-2xl"></div>
      </div>

      <div v-else-if="filteredProducts.length > 0" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
        <QProductCard
          v-for="p in filteredProducts"
          :key="p.produto_vendedor_id"
          :name="p.nome"
          :producer="p.vendedor_nome"
          :price="formatPrice(p.preco)"
          :image="getImageUrl(p.imagem_url)"
          @add="handleAddToCart(p)"
          class="hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
        />
      </div>

      <div v-else class="text-center py-20 bg-white rounded-[3rem] border border-dashed border-gray-200">
         <div class="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
            <Search :size="32" />
         </div>
         <h2 class="text-xl font-black text-gray-900 mb-2">Nenhum produto encontrado</h2>
         <p class="text-gray-500 font-medium">Tente buscar por outro nome ou mudar a categoria filtrada.</p>
         <button @click="searchQuery = ''; activeCategoryId = 'todas'" class="mt-6 text-[#01A66F] font-bold uppercase tracking-widest text-xs hover:underline">
           Limpar filtros
         </button>
      </div>

    </main>
    <Footer />
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap');
:deep(h1), :deep(h2), :deep(h3), span, p, button, input, select {
  font-family: 'Inter', sans-serif;
}
.scrollbar-hide::-webkit-scrollbar { display: none; }
.scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
</style>
