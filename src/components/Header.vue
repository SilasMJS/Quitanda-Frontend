<script setup lang="ts">
import { ref } from 'vue';
import { Search, ShoppingBag, MapPin, ChevronDown, Menu, X, Map as MapIcon, Loader2 } from 'lucide-vue-next';
import { useLocationStore } from '@/stores/location';
import { useCartStore } from '@/stores/cart';

const isMobileMenuOpen = ref(false);
const locationStore = useLocationStore();
const cartStore = useCartStore();

const handleDetectLocation = async () => {
  try {
    await locationStore.detectLocation();
  } catch (err) {
    alert('Erro ao obter localização. Verifique se o GPS está ativo e se você deu permissão ao navegador.');
  }
};
</script>

<template>
  <header class="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative">
    <!-- Top Nav (Desktop & Mobile) -->
    <div class="flex justify-between items-center py-4 md:py-6">
      <!-- Logo (Left) -->
      <router-link to="/" class="flex items-center">
        <img src="@/assets/logo.svg" alt="Logo" class="w-8 h-8 md:w-9 md:h-9 mr-[-4px] translate-y-[1px]" />
        <span class="text-xl md:text-2xl font-bold text-[#01A66F] leading-none">uitanda.com</span>
      </router-link>

      <!-- Mobile Menu Button (Right) -->
      <button @click="isMobileMenuOpen = true" class="md:hidden p-2 bg-[#01A66F] text-white rounded-lg hover:bg-[#008f5d] transition-colors">
        <Menu :size="20" />
      </button>

      <!-- Nav Links (Desktop) -->
      <nav class="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-800">
        <router-link to="/map" class="hover:text-[#01A66F]">Mapa</router-link>
        <router-link to="/" class="hover:text-[#01A66F]">Quem somos</router-link>
        <router-link to="/cart" class="hover:text-[#01A66F] relative">
          Minha Sacola
          <span v-if="cartStore.totalItems > 0" class="absolute -top-2 -right-4 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
            {{ cartStore.totalItems }}
          </span>
        </router-link>
        
        <button 
          @click="handleDetectLocation"
          :disabled="locationStore.loading"
          class="bg-[#01A66F] text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[#008f5d] transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
        >
          <Loader2 v-if="locationStore.loading" :size="16" class="animate-spin" />
          <MapPin v-else :size="16" />
          <span class="max-w-[120px] truncate">{{ locationStore.label }}</span>
          <ChevronDown v-if="!locationStore.loading" :size="14" />
        </button>
      </nav>
    </div>

    <!-- Mobile Menu Overlay -->
    <div v-if="isMobileMenuOpen" class="fixed inset-0 z-50 md:hidden flex justify-end">
      <!-- Backdrop -->
      <div class="fixed inset-0 bg-black/50" @click="isMobileMenuOpen = false"></div>
      
      <!-- Menu Content -->
      <div class="relative w-64 max-w-[80%] bg-white h-full shadow-2xl flex flex-col pt-6 px-6">
        <button @click="isMobileMenuOpen = false" class="absolute top-4 right-4 p-2 text-gray-500 hover:text-[#01A66F]">
          <X :size="24" />
        </button>

        <div class="flex items-center mb-8 border-b pb-4">
          <img src="@/assets/logo.svg" alt="Logo" class="w-8 h-8 mr-[-4px] translate-y-[1px]" />
          <span class="text-xl font-bold text-[#01A66F] leading-none">uitanda.com</span>
        </div>

        <nav class="flex flex-col gap-6 text-base font-semibold text-gray-800">
          <router-link @click="isMobileMenuOpen = false" to="/map" class="hover:text-[#01A66F] flex items-center gap-3">
            <MapIcon :size="20" class="text-gray-400" /> Mapa
          </router-link>
          <router-link @click="isMobileMenuOpen = false" to="/" class="hover:text-[#01A66F] flex items-center gap-3">
            <Search :size="20" class="text-gray-400" /> Quem somos
          </router-link>
          <router-link @click="isMobileMenuOpen = false" to="/cart" class="hover:text-[#01A66F] flex items-center gap-3">
            <ShoppingBag :size="20" class="text-gray-400" /> Minha Sacola
          </router-link>
          
          <div class="mt-4 pt-4 border-t border-gray-100">
            <button 
              @click="handleDetectLocation(); isMobileMenuOpen = false"
              :disabled="locationStore.loading"
              class="w-full bg-[#01A66F] text-white px-4 py-3 rounded-lg flex items-center justify-between hover:bg-[#008f5d] transition-colors disabled:opacity-70"
            >
              <div class="flex items-center gap-2 truncate">
                <Loader2 v-if="locationStore.loading" :size="18" class="animate-spin" />
                <MapPin v-else :size="18" />
                <span class="truncate">{{ locationStore.label }}</span>
              </div>
              <ChevronDown v-if="!locationStore.loading" :size="16" />
            </button>
          </div>
        </nav>
      </div>
    </div>
  </header>
</template>
