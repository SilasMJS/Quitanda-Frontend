<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { ChevronDown } from 'lucide-vue-next';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import QProducerCard from '@/components/QProducerCard.vue';
import QSectionTitle from '@/components/QSectionTitle.vue';
import QSearchArea from '@/components/QSearchArea.vue';
import QBanner from '@/components/QBanner.vue';
import QProductGrid from '@/components/QProductGrid.vue';
import { comunidadeService } from '@/services/comunidades';

const searchQuery = ref('');
const isCommunityDropdownOpen = ref(false);
const communities = ref<any[]>([]);

const products = {
  artesanais: [
    { id: 1, name: 'Alface Roxa', producer: 'Horta Primavera', price: 'R$ 3,00', image: 'https://images.unsplash.com/photo-1622206141540-5844544d3fa5?auto=format&fit=crop&w=200&h=150' },
    { id: 2, name: 'Alface Roxa', producer: 'Horta Primavera', price: 'R$ 3,00', image: 'https://images.unsplash.com/photo-1622206141540-5844544d3fa5?auto=format&fit=crop&w=200&h=150' },
    { id: 3, name: 'Alface Roxa', producer: 'Horta Primavera', price: 'R$ 3,00', image: 'https://images.unsplash.com/photo-1622206141540-5844544d3fa5?auto=format&fit=crop&w=200&h=150' },
  ],
  bolos: [
    { id: 4, name: 'Alface Doce', producer: 'Horta Primavera', price: 'R$ 3,00', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=200&h=150' },
    { id: 5, name: 'Alface Doce', producer: 'Horta Primavera', price: 'R$ 3,00', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=200&h=150' },
    { id: 6, name: 'Alface Doce', producer: 'Horta Primavera', price: 'R$ 3,00', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=200&h=150' },
  ]
};

const nearbySellers = [
  { id: 1, name: 'Seu Raimundo' },
  { id: 2, name: 'Seu Raimundo' },
  { id: 3, name: 'Seu Raimundo' },
  { id: 4, name: 'Seu Raimundo' },
];

onMounted(async () => {
  try {
    const data = await comunidadeService.listarTodas();
    communities.value = data;
  } catch (error) {
    console.error('Erro ao carregar comunidades:', error);
  }
});
</script>

<template>
  <div class="min-h-screen bg-white flex flex-col font-sans">
    <Header />

    <main class="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex-1">
      <QSearchArea v-model="searchQuery" class="mt-4">
        <template #prefix>
          <div class="relative min-w-[180px]">
            <button 
              @click="isCommunityDropdownOpen = !isCommunityDropdownOpen"
              class="w-full bg-[#B2F5D1] text-[#01A66F] px-6 py-3 rounded-lg font-bold flex items-center justify-between text-sm md:text-base"
            >
              Comunidades
              <ChevronDown :size="18" :class="{'rotate-180': isCommunityDropdownOpen}" class="transition-transform" />
            </button>
            
            <div v-if="isCommunityDropdownOpen" class="absolute top-full left-0 w-full bg-[#B2F5D1] shadow-xl rounded-xl mt-2 py-2 z-40 border border-[#01A66F]/10">
              <router-link 
                v-for="comm in communities" 
                :key="comm.id"
                :to="'/community/' + comm.id"
                class="block px-6 py-3 text-sm font-bold text-[#01A66F] hover:bg-[#01A66F] hover:text-white transition-colors"
                @click="isCommunityDropdownOpen = false"
              >
                {{ comm.name }}
              </router-link>
            </div>
          </div>
        </template>
      </QSearchArea>

      <!-- Em Destaque -->
      <section class="mb-12 md:mb-16 text-center">
        <QSectionTitle title="Em Destaque" center />
        <div class="flex justify-center flex-wrap gap-6 md:gap-16">
          <router-link 
            v-for="comm in communities" 
            :key="comm.id" 
            :to="'/community/' + comm.id"
            class="flex flex-col items-center gap-2 md:gap-3 group"
          >
            <div class="w-16 h-16 md:w-20 md:h-20 bg-gray-200 rounded-full group-hover:ring-4 group-hover:ring-[#B2F5D1] transition-all"></div>
            <span class="text-[10px] md:text-xs font-bold text-gray-900 group-hover:text-[#01A66F]">{{ comm.name }}</span>
          </router-link>
        </div>
      </section>

      <QBanner 
        image="https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80"
        title="Aproximando saúde e produtos de qualidade para você"
        class="mb-16"
      />

      <!-- Melhores Produtos -->
      <section class="mb-12 md:mb-16">
        <div class="text-center mb-8 md:mb-12">
          <h2 class="text-xl md:text-2xl font-bold text-gray-900 mb-2">Melhores Produtos</h2>
          <p class="text-gray-500 text-xs md:text-sm italic">Veja produtos colhidos e fabricados pertinho de você</p>
        </div>

        <div class="mb-12 md:mb-16">
          <QSectionTitle title="Artesanais" center />
          <QProductGrid :products="products.artesanais" />
        </div>

        <div class="mb-12 md:mb-16">
          <QSectionTitle title="Bolos" center />
          <QProductGrid :products="products.bolos" />
        </div>
      </section>

      <!-- Bottom Map & Nearby -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 mb-16 md:mb-20 items-start">
        <router-link to="/map" class="group">
          <QSectionTitle title="Ver no Mapa" />
          <div class="rounded-2xl md:rounded-3xl overflow-hidden shadow-md h-48 md:h-64 border border-gray-100 transition-transform group-hover:scale-[1.02]">
            <img 
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80" 
              alt="Mapa" 
              class="w-full h-full object-cover opacity-80"
            />
          </div>
        </router-link>

        <section>
          <QSectionTitle title="Vendedores Perto de Você" />
          <div class="grid grid-cols-2 gap-3 md:gap-4">
            <QProducerCard 
              v-for="seller in nearbySellers" 
              :key="seller.id" 
              :name="seller.name"
            />
          </div>
        </section>
      </div>
    </main>

    <Footer />
  </div>
</template>
