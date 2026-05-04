<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { SlidersHorizontal, MapPin, ShoppingCart } from 'lucide-vue-next';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import QProducerCard from '@/components/QProducerCard.vue';
import QSectionTitle from '@/components/QSectionTitle.vue';
import QBanner from '@/components/QBanner.vue';
import { comunidadeService } from '@/services/comunidades';

const route = useRoute();
const community = ref<any>(null);
const catalog = ref<any[]>([]);
const loading = ref(true);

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

const formatPrice = (value: number) => {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
};
</script>

<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    <Header />

    <main class="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-20 flex-1">
      <div v-if="loading" class="flex justify-center items-center h-64">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2E7D32]"></div>
      </div>

      <template v-else>
        <section class="mt-8 mb-6">
          <h1 class="text-2xl md:text-3xl font-bold text-gray-900">{{ community?.nome }}</h1>
        </section>

        <QBanner 
          :image="community?.imagem_url || 'https://images.unsplash.com/photo-1595113316349-9fa4eb24f884?w=1200'"
          height="h-[250px] md:h-[400px]"
        />
        
        <p class="text-xs text-gray-500 mt-2 flex items-center gap-1">
          <MapPin :size="12" /> {{ community?.descricao_curta }}
        </p>

        <!-- Catálogo de Produtos -->
        <section class="mt-12">
          <QSectionTitle title="Produtos da Comunidade" />
          
          <div v-if="catalog.length === 0" class="text-center py-20">
             <p class="text-gray-400">Nenhum produto disponível nesta comunidade no momento.</p>
          </div>

          <div v-else class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 mt-6">
            <div v-for="item in catalog" :key="item.produto_id" class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
              <img :src="item.produtos_vendedores[0]?.imagem_url || 'https://via.placeholder.com/150'" class="w-full h-40 object-cover" />
              <div class="p-4">
                <h3 class="font-bold text-gray-800 text-lg">{{ item.nome }}</h3>
                <p class="text-xs text-gray-500 mb-3">{{ item.descricao }}</p>
                
                <div class="flex items-center justify-between mt-auto">
                  <div>
                    <p class="text-[10px] text-gray-400 uppercase font-bold">A partir de</p>
                    <p class="text-[#2E7D32] font-black text-xl">{{ formatPrice(item.produtos_vendedores[0]?.preco) }}</p>
                  </div>
                  <button class="bg-[#2E7D32] text-white p-2 rounded-xl hover:bg-[#1B5E20] transition-colors">
                    <ShoppingCart :size="20" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </template>
    </main>

    <Footer />
  </div>
</template>
