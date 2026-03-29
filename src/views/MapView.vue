<script setup lang="ts">
import { useRouter } from 'vue-router';
import { MapPin, RotateCcw } from 'lucide-vue-next';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';

const router = useRouter();

const markers = [
  { id: 1, name: 'Hortas Dirceu', top: '25%', left: '60%' },
  { id: 2, name: 'Condomínio Coral', top: '75%', left: '25%' },
];
</script>

<template>
  <div class="min-h-screen bg-white flex flex-col font-sans overflow-hidden">
    <!-- Header: Apenas Desktop -->
    <Header class="hidden md:block" />

    <main class="flex-1 flex flex-col md:max-w-7xl md:mx-auto md:w-full md:px-4 sm:px-6 lg:px-8 md:py-8">
      <div class="flex flex-col gap-6 flex-1">
        <div class="hidden md:flex justify-between items-center">
          <h1 class="text-2xl font-bold text-gray-900">Mapa de Produtores</h1>
        </div>

        <!-- Map Container -->
        <!-- Mobile: Tela Cheia | Desktop: Card Estilizado -->
        <div class="relative w-full flex-1 md:h-[650px] md:rounded-3xl overflow-hidden md:shadow-2xl md:border md:border-gray-100 bg-gray-100">
          
          <!-- Map Placeholder -->
          <div class="absolute inset-0 grayscale opacity-80">
            <img 
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1600&q=80" 
              alt="Mapa de Fundo" 
              class="w-full h-full object-cover"
            />
          </div>

          <!-- Floating Info Mobile (Apenas Mobile para compensar ausência do Header) -->
          <div class="absolute top-6 left-1/2 -translate-x-1/2 z-20 md:hidden w-[90%] flex flex-col items-center gap-4">
             <div class="bg-[#01A66F] text-white px-6 py-3 rounded-xl flex items-center gap-2 shadow-xl font-bold text-sm">
                <MapPin :size="18" />
                Localidade
             </div>
          </div>

          <!-- Map Markers -->
          <div 
            v-for="marker in markers" 
            :key="marker.id"
            class="absolute z-10 flex flex-col items-center"
            :style="{ top: marker.top, left: marker.left }"
          >
            <div class="w-10 h-10 md:w-14 md:h-14 bg-gray-300 rounded-full border-[3px] border-gray-600 shadow-lg flex items-center justify-center transition-transform hover:scale-110 cursor-pointer">
            </div>
            <span class="mt-1 bg-white/95 px-2 py-0.5 rounded shadow-md text-[9px] md:text-[11px] font-bold text-gray-900 border border-gray-200">
              {{ marker.name }}
            </span>
          </div>

          <!-- Floating Back Button (Apenas Mobile) -->
          <div class="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 md:hidden">
            <button 
              @click="router.back()"
              class="bg-[#0A2A1F] text-white px-10 py-3 rounded-xl flex items-center gap-2 shadow-2xl font-bold text-sm hover:bg-black transition-colors"
            >
              <RotateCcw :size="18" />
              VOLTAR
            </button>
          </div>
        </div>
      </div>
    </main>

    <!-- Footer: Apenas Desktop -->
    <Footer class="hidden md:block" />
  </div>
</template>

<style scoped>
/* Ocultar scrollbar se necessário para o mapa mobile full-height */
:deep(body) {
  overflow: hidden;
}
</style>
