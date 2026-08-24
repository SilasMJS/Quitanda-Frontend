<script setup lang="ts">
import { getImageUrl } from '@/services/api';
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { Store, Search, Filter } from 'lucide-vue-next';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import QProducerCard from '@/components/QProducerCard.vue';
import { vendedorService } from '@/services/vendedores';
import { comunidadeService } from '@/services/comunidades';

const router = useRouter();
const sellers = ref<any[]>([]);
const communities = ref<any[]>([]);
const loading = ref(true);
const searchQuery = ref('');
const activeCommunityId = ref('todas');

onMounted(async () => {
  try {
    const [sellersData, communitiesData] = await Promise.all([
      vendedorService.listarTodos(),
      comunidadeService.listarTodas()
    ]);
    
    // Pegar detalhes para ter as comunidades vinculadas
    const detailedSellers = await Promise.all(
      sellersData.map((v: any) => vendedorService.getPorId(v.id))
    );
    
    sellers.value = detailedSellers;
    communities.value = communitiesData;
  } catch (error) {
    console.error('Erro ao buscar vendedores:', error);
  } finally {
    loading.value = false;
  }
});

const filteredSellers = computed(() => {
  return sellers.value.filter(seller => {
    const matchesSearch = seller.nome_fantasia?.toLowerCase().includes(searchQuery.value.toLowerCase()) || 
                          seller.descricao?.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchesCommunity = activeCommunityId.value === 'todas' || seller.comunidade_id === activeCommunityId.value;
    return matchesSearch && matchesCommunity;
  });
});

const goToProducer = (id: string) => {
  router.push(`/producer/${id}`);
};
</script>

<template>
  <div class="min-h-screen bg-gray-50 flex flex-col font-sans">
    <Header />

    <!-- Friendly Pastel Hero Header -->
    <section class="bg-[#F0FAF5] pt-16 pb-20 px-4 sm:px-6 lg:px-8 border-b border-[#E8F8F0] relative overflow-hidden">
      <!-- Decorações Amigáveis -->
      <div class="absolute inset-0 opacity-40" style="background-image: radial-gradient(#01A66F 1px, transparent 1px); background-size: 40px 40px;"></div>
      <div class="absolute top-0 left-0 w-80 h-80 bg-[#B2F5D1]/40 rounded-full blur-[80px] -translate-y-1/2 -translate-x-1/2"></div>
      <div class="absolute bottom-0 right-0 w-96 h-96 bg-[#40C993]/20 rounded-full blur-[100px] translate-y-1/3 translate-x-1/4"></div>

      <div class="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 relative z-10">
        <div class="flex-1 text-center md:text-left">
          <div class="inline-flex items-center gap-2 bg-white text-[#01A66F] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-6 border border-[#B2F5D1] shadow-sm">
            <Store :size="14" /> Produtores Locais
          </div>
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight mb-6 leading-[1.1]">
            Vendedores <br class="hidden md:block"/> parceiros
          </h1>
          <p class="text-gray-600 font-medium text-base md:text-lg max-w-xl mx-auto md:mx-0">
            Conheça as mãos de quem planta e colhe os alimentos que chegam à sua mesa com qualidade e frescor.
          </p>
        </div>
      </div>
    </section>

    <main class="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex-1 py-10 relative z-20">
      
      <!-- Barra de Filtros -->
      <div class="bg-white rounded-[2rem] p-4 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-4 mb-12">
        <!-- Search -->
        <div class="relative w-full md:flex-1 h-12">
           <Search :size="20" class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
           <input 
             v-model="searchQuery"
             type="text" 
             placeholder="Buscar vendedor ou produto..." 
             class="w-full h-full bg-gray-50 rounded-xl pl-12 pr-4 text-sm font-bold text-gray-900 border border-gray-100 focus:outline-none focus:border-[#01A66F] focus:bg-white transition-colors placeholder:font-medium"
           >
        </div>
        
        <!-- Filter Desktop Pill -->
        <div class="hidden md:flex items-center gap-2 bg-gray-50 px-2 py-2 rounded-xl h-12 border border-gray-100 shrink-0 overflow-x-auto scrollbar-hide max-w-[50%]">
           <div class="text-xs font-black text-gray-400 uppercase tracking-widest px-3 shrink-0 flex items-center gap-1">
             <Filter :size="14" /> Filtrar:
           </div>
           <button 
             @click="activeCommunityId = 'todas'"
             :class="['px-4 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 whitespace-nowrap', activeCommunityId === 'todas' ? 'bg-[#01A66F] text-white shadow-md' : 'text-gray-500 hover:bg-white hover:shadow-sm']"
           >
             Todas
           </button>
           <button 
             v-for="comm in communities" :key="comm.id"
             @click="activeCommunityId = comm.id"
             :class="['px-4 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 whitespace-nowrap', activeCommunityId === comm.id ? 'bg-[#01A66F] text-white shadow-md' : 'text-gray-500 hover:bg-white hover:shadow-sm']"
           >
             {{ comm.nome }}
           </button>
        </div>

        <!-- Filter Mobile Select -->
        <div class="md:hidden w-full h-12 relative">
          <Filter :size="16" class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <select 
            v-model="activeCommunityId"
            class="w-full h-full bg-gray-50 rounded-xl pl-10 pr-4 text-sm font-bold text-gray-900 border border-gray-100 focus:outline-none focus:border-[#01A66F]"
          >
             <option value="todas">Todas as comunidades</option>
             <option v-for="comm in communities" :key="comm.id" :value="comm.id">{{ comm.nome }}</option>
          </select>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <div v-for="i in 8" :key="i" class="aspect-[4/5] bg-gray-200 animate-pulse rounded-[2rem]"></div>
      </div>

      <!-- Vendedores Grid -->
      <div v-else-if="filteredSellers.length > 0" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
        <QProducerCard 
          v-for="seller in filteredSellers" 
          :key="seller.id" 
          :name="seller.nome_fantasia"
          :image="getImageUrl(seller.imagem_url)"
          @click="goToProducer(seller.id)"
        />
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-20 bg-white rounded-[3rem] border border-dashed border-gray-200">
         <div class="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
            <Search :size="32" />
         </div>
         <h2 class="text-xl font-black text-gray-900 mb-2">Nenhum vendedor encontrado</h2>
         <p class="text-gray-500 font-medium">Tente buscar por outro nome ou mudar a comunidade filtrada.</p>
         <button @click="searchQuery = ''; activeCommunityId = 'todas'" class="mt-6 text-[#01A66F] font-bold uppercase tracking-widest text-xs hover:underline">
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
