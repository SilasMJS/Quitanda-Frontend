<script setup lang="ts">
import { getImageUrl } from '@/services/api';
import { reactive, ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { MapPin, Search, ChevronRight, Store } from 'lucide-vue-next';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import InitialsAvatar from '@/components/InitialsAvatar.vue';
import { comunidadeService } from '@/services/comunidades';

const router = useRouter();
const communities = ref<any[]>([]);
const brokenImages = reactive<Record<string, boolean>>({});
const loading = ref(true);
const searchQuery = ref('');

onMounted(async () => {
  try {
    communities.value = await comunidadeService.listarTodas();
  } catch (error) {
    console.error('Erro ao buscar comunidades:', error);
  } finally {
    loading.value = false;
  }
});

const filteredCommunities = computed(() => {
  return communities.value.filter(comm => 
    comm.nome?.toLowerCase().includes(searchQuery.value.toLowerCase()) || 
    comm.descricao_curta?.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

const goToCommunity = (id: string) => {
  router.push(`/community/${id}`);
};
</script>

<template>
  <div class="min-h-screen bg-white flex flex-col font-sans">
    <Header />

    <!-- Friendly Pastel Hero Header -->
    <section class="bg-[#F0FAF5] pt-16 pb-20 px-4 sm:px-6 lg:px-8 border-b border-[#E8F8F0] relative overflow-hidden">
      <!-- Decorações Amigáveis -->
      <div class="absolute inset-0 opacity-40" style="background-image: radial-gradient(#01A66F 1px, transparent 1px); background-size: 40px 40px;"></div>
      <div class="absolute top-0 right-0 w-80 h-80 bg-[#B2F5D1]/40 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
      <div class="absolute bottom-0 left-0 w-96 h-96 bg-[#40C993]/20 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4"></div>

      <div class="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 relative z-10">
        <div class="flex-1 text-center md:text-left">
          <div class="inline-flex items-center gap-2 bg-white text-[#01A66F] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-6 border border-[#B2F5D1] shadow-sm">
            <MapPin :size="14" /> Cooperativas
          </div>
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight mb-6 leading-[1.1]">
            Comunidades <br class="hidden md:block"/> parceiras
          </h1>
          <p class="text-gray-600 font-medium text-base md:text-lg max-w-xl mx-auto md:mx-0">
            Encontre polos de agricultura familiar próximos a você e descubra uma variedade de produtos frescos de produtores unidos.
          </p>
        </div>
        
        <div class="w-full md:w-[400px]">
           <div class="relative h-14 bg-white/90 backdrop-blur-sm rounded-[2rem] shadow-[0_10px_40px_rgba(1,166,111,0.1)] border border-white overflow-hidden flex items-center pr-2 transition-all focus-within:ring-2 focus-within:ring-[#B2F5D1] focus-within:bg-white">
              <Search :size="20" class="absolute left-5 text-[#01A66F]" />
              <input 
                v-model="searchQuery"
                type="text" 
                placeholder="Qual bairro ou comunidade?" 
                class="w-full h-full bg-transparent pl-14 pr-4 text-sm font-bold text-gray-900 focus:outline-none placeholder:font-medium placeholder:text-gray-400"
              >
              <button class="w-10 h-10 bg-[#FFB300] rounded-full text-white flex items-center justify-center shrink-0 hover:bg-[#FFA000] transition-colors shadow-sm">
                <ChevronRight :size="20" />
              </button>
           </div>
        </div>
      </div>
    </section>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex-1 py-16">
      
      <!-- Loading State -->
      <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="i in 6" :key="i" class="h-64 bg-gray-50 border border-gray-100 animate-pulse rounded-[3rem]"></div>
      </div>

      <!-- Comunidades Grid -->
      <div v-else-if="filteredCommunities.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        <div 
          v-for="comm in filteredCommunities" 
          :key="comm.id"
          @click="goToCommunity(comm.id)"
          class="bg-white rounded-[3rem] p-6 shadow-sm border border-gray-100 hover:shadow-2xl hover:border-[#01A66F]/20 hover:-translate-y-1 transition-all cursor-pointer group flex flex-col h-full"
        >
          <!-- Imagem da Comunidade -->
          <div class="w-full h-48 bg-gray-100 rounded-[2rem] overflow-hidden mb-6 relative">
            <img
              v-if="comm.imagem_url && !brokenImages[comm.id]"
              :src="getImageUrl(comm.imagem_url)"
              @error="brokenImages[comm.id] = true"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <InitialsAvatar v-else :name="comm.nome" text-class="text-4xl" bg-class="bg-gray-50" />
            <!-- Tag -->
            <div class="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black text-gray-900 uppercase tracking-widest shadow-sm">
               Comunidade
            </div>
          </div>
          
          <!-- Infos -->
          <div class="flex-1 flex flex-col">
            <h2 class="text-2xl font-black text-gray-900 mb-2 group-hover:text-[#01A66F] transition-colors leading-tight">
              {{ comm.nome }}
            </h2>
            <p class="text-gray-500 font-medium text-sm leading-relaxed mb-6 line-clamp-3">
              {{ comm.descricao_curta || 'Uma comunidade unida de produtores locais focada em levar o melhor do campo para a cidade.' }}
            </p>
            
            <div class="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
              <span class="text-xs font-black text-gray-400 uppercase tracking-widest">
                Produtores locais
              </span>
              <div class="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-[#01A66F] group-hover:bg-[#01A66F] group-hover:text-white transition-colors">
                <ChevronRight :size="20" />
              </div>
            </div>
          </div>
        </div>

      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-32 bg-gray-50 rounded-[3rem] border border-dashed border-gray-200">
         <div class="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300 shadow-sm">
            <Store :size="32" />
         </div>
         <h2 class="text-2xl font-black text-gray-900 mb-2">Comunidade não encontrada</h2>
         <p class="text-gray-500 font-medium max-w-sm mx-auto">Não encontramos nenhuma comunidade com esse nome. Tente pesquisar novamente.</p>
         <button @click="searchQuery = ''" class="mt-8 bg-[#01A66F] text-white px-6 py-3 rounded-full font-black uppercase tracking-widest text-xs hover:bg-[#008f5d] transition-colors">
           Ver todas as comunidades
         </button>
      </div>

    </main>
    <Footer />
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap');
:deep(h1), :deep(h2), :deep(h3), span, p, button, input {
  font-family: 'Inter', sans-serif;
}
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;  
  overflow: hidden;
}
</style>
