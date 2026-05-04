<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { ChevronDown, Search, MapPin } from 'lucide-vue-next';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import QProducerCard from '@/components/QProducerCard.vue';
import QProductGrid from '@/components/QProductGrid.vue';
import { comunidadeService } from '@/services/comunidades';
import { vendedorService } from '@/services/vendedores';
import { produtoService } from '@/services/produtos';

const router = useRouter();
const searchQuery = ref('');
const isCommunityDropdownOpen = ref(false);
const communities = ref<any[]>([]);
const nearbySellers = ref<any[]>([]);
const allProducts = ref<any[]>([]);
const loading = ref(true);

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
  } catch (error) {
    console.error('Erro ao carregar dados:', error);
  } finally {
    loading.value = false;
  }
});

// Filtros por categoria real do banco
const artesanais = computed(() => allProducts.value.filter(p => p.categoria === 'artesanais'));
const bolos = computed(() => allProducts.value.filter(p => p.categoria === 'bolos'));
const frutas = computed(() => allProducts.value.filter(p => p.categoria === 'frutas'));

const goToCommunity = (id: string) => {
  router.push(`/community/${id}`);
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
      </section>

      <!-- Bottom Grid -->
      <section class="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
        <div>
          <h2 class="text-xl font-bold text-gray-800 mb-8">Ver no Mapa</h2>
          <div class="h-80 bg-gray-100 rounded-3xl overflow-hidden border border-gray-100 shadow-inner">
             <img src="https://images.unsplash.com/photo-1569336415962-a4bd9f6dfc0f?w=800&q=80" class="w-full h-full object-cover opacity-60 contrast-125" />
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
