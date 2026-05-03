<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { SlidersHorizontal, MapPin } from 'lucide-vue-next';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import QProducerCard from '@/components/QProducerCard.vue';
import QActivityCard from '@/components/QActivityCard.vue';
import QSectionTitle from '@/components/QSectionTitle.vue';
import QSearchArea from '@/components/QSearchArea.vue';
import QBanner from '@/components/QBanner.vue';
import QProductGrid from '@/components/QProductGrid.vue';
import { comunidadeService } from '@/services/comunidades';

const route = useRoute();
const searchQuery = ref('');
const community = ref<any>(null);
const products = ref<any[]>([]);
const producers = ref<any[]>([]);

const activities = [
  { id: 1, date: '01/01/2026', author: 'Seu Raimundo', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur fermentum erat purus.' },
  { id: 2, date: '01/01/2026', author: 'Seu Raimundo', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur fermentum erat purus.' },
  { id: 3, date: '01/01/2026', author: 'Seu Raimundo', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur fermentum erat purus.' },
  { id: 4, date: '01/01/2026', author: 'Seu Raimundo', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur fermentum erat purus.' },
];

onMounted(async () => {
  const id = route.params.id as string;
  try {
    const commData = await comunidadeService.getPorId(id);
    community.value = commData;
    
    // O backend retorna produtos da comunidade neste endpoint
    const productsData = await comunidadeService.listarProdutos(id);
    products.value = productsData;

    // Extrair produtores únicos dos produtos (como simplificação)
    const uniqueProducers = new Map();
    productsData.forEach((p: any) => {
      if (p.vendedor && !uniqueProducers.has(p.vendedor.id)) {
        uniqueProducers.set(p.vendedor.id, p.vendedor);
      }
    });
    producers.value = Array.from(uniqueProducers.values());
    
  } catch (error) {
    console.error('Erro ao carregar dados da comunidade:', error);
  }
});
</script>

<template>
  <div class="min-h-screen bg-white flex flex-col font-sans">
    <Header />

    <main class="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-20 flex-1">
      <section class="mt-8 mb-6">
        <h1 class="text-2xl md:text-3xl font-bold text-gray-900">{{ community?.nome || 'Carregando...' }}</h1>
      </section>

      <QBanner 
        :image="community?.imagem_url || 'https://images.unsplash.com/photo-1595113316349-9fa4eb24f884?auto=format&fit=crop&w=1200&q=80'"
        height="h-[250px] md:h-[450px]"
        :overlay="false"
      />
      <p v-if="community" class="text-[10px] text-gray-500 mt-2 flex items-center gap-1">
        <MapPin :size="10" /> {{ community.descricao_curta }}
      </p>

      <!-- História Mobile -->
      <section class="md:hidden mt-8 mb-12">
        <p class="text-sm text-gray-600 leading-relaxed mb-6">
          Conheça os Horticultores da nossa comunidade, onde produzimos alimentos frescos e saudáveis com muito amor e dedicação.
        </p>
        <button class="w-full bg-[#34D399] text-white py-3 rounded-xl font-bold shadow-sm hover:bg-[#2bc48a] transition-colors">
          VER MAIS
        </button>
      </section>

      <!-- Seção Produtos -->
      <section class="mt-12 md:mt-16">
        <QSectionTitle title="Produtos" />
        
        <QBanner 
          image="https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&w=1200&q=80"
          height="h-24 md:h-48"
          :overlay="false"
        />
        <p class="text-[9px] md:text-xs text-gray-500 italic mb-8">Seus produtos da altíssima qualidade, com uso de agrotóxicos, altamente saudáveis</p>

        <QSearchArea 
          v-model="searchQuery" 
          placeholder="Pesquisar produto"
          show-filter
        >
          <template #filter-icon>
            <SlidersHorizontal :size="18" />
          </template>
        </QSearchArea>

        <QProductGrid :products="products" class="mb-16" />
      </section>

      <!-- Produtores & História -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 mb-20">
        <section>
          <QSectionTitle title="Produtores" />
          <div class="grid grid-cols-2 md:grid-cols-2 gap-4 max-w-sm mx-auto md:mx-0">
            <router-link 
              v-for="p in producers" 
              :key="p.id" 
              :to="'/producer/' + p.id"
              class="block"
            >
              <QProducerCard :name="p.name" />
            </router-link>
          </div>
        </section>

        <section class="hidden md:block">
          <QSectionTitle title="Conheça nossa História" />
          <div class="text-sm text-gray-600 leading-relaxed mb-8">
            <p class="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur fermentum erat purus. Curabitur hendrerit, odio non ultricies convallis, magna purus scelerisque mi, in sagittis ipsum arcu semper quam. </p>
            <p>Donec luctus pretium nisl, nec pulvinar felis interdum sit amet. Aliquam elementum diam at metus pellentesque blandit.</p>
          </div>
          <button class="bg-[#01A66F] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#008f5d] transition-colors">
            VER MAIS
          </button>
        </section>
      </div>

      <!-- Atividades -->
      <section>
        <QSectionTitle title="Atividades" />
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <QActivityCard 
            v-for="act in activities" 
            :key="act.id" 
            v-bind="act"
          />
        </div>
      </section>
    </main>

    <Footer />
  </div>
</template>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
