<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { Search, ShoppingBag, MapPin, ChevronDown, Menu, X, Map as MapIcon, Loader2, Store } from 'lucide-vue-next';
import { Menu as HMenu, MenuButton, MenuItems, MenuItem } from '@headlessui/vue';
import { useLocationStore } from '@/stores/location';
import { useCartStore } from '@/stores/cart';
import { useToastStore } from '@/stores/toast';

const exploreLinks = [
  { to: '/vendedores', label: 'Vendedores' },
  { to: '/produtos', label: 'Produtos' },
  { to: '/comunidades', label: 'Comunidades' },
  { to: '/map', label: 'Mapa' },
];

const isMobileMenuOpen = ref(false);
const isScrolled = ref(false);
const locationStore = useLocationStore();
const cartStore = useCartStore();
const toastStore = useToastStore();

const handleDetectLocation = async () => {
  try {
    await locationStore.detectLocation();
  } catch (err) {
    toastStore.error('Não foi possível obter sua localização. Verifique se o GPS está ativo e se você deu permissão ao navegador.');
  }
};

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<template>
  <header 
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      isScrolled ? 'py-2' : 'py-4 md:py-6'
    ]"
  >
    <div 
      :class="[
        'max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 transition-all duration-300',
        isScrolled ? 'px-4' : 'px-4 sm:px-6 lg:px-8'
      ]"
    >
      <div 
        :class="[
          'flex justify-between items-center transition-all duration-300',
          isScrolled 
            ? 'bg-white/80 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-full px-6 py-3 border border-white/20' 
            : 'bg-transparent'
        ]"
      >
        <!-- Logo (Left) -->
        <router-link to="/" class="flex items-center hover:opacity-90 transition-opacity">
          <img src="@/assets/logo.svg" alt="Logo" class="w-8 h-8 md:w-9 md:h-9 mr-[-4px] translate-y-[1px]" />
          <span class="text-xl md:text-2xl font-bold text-[#01A66F] leading-none tracking-tight">uitanda.com</span>
        </router-link>

        <!-- Mobile Menu Button (Right) -->
        <button
          @click="isMobileMenuOpen = true"
          class="lg:hidden p-2.5 bg-gray-50 text-gray-800 rounded-full hover:bg-gray-100 transition-colors active:scale-95"
        >
          <Menu :size="20" />
        </button>

        <!-- Nav Links (Desktop) -->
        <nav class="hidden lg:flex items-center gap-1">
          <router-link
            to="/quem-somos"
            class="px-4 py-2.5 rounded-full text-sm font-bold text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-all"
            active-class="bg-gray-100 text-gray-900"
          >
            Quem Somos
          </router-link>

          <router-link
            to="/vitrine"
            class="px-4 py-2.5 rounded-full text-sm font-bold text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-all"
            active-class="bg-gray-100 text-gray-900"
          >
            Vitrine
          </router-link>

          <HMenu as="div" class="relative">
            <MenuButton class="flex items-center gap-1 px-4 py-2.5 rounded-full text-sm font-bold text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-all focus:outline-none">
              Explorar <ChevronDown :size="14" class="opacity-60" />
            </MenuButton>
            <transition enter-active-class="transition duration-100 ease-out" enter-from-class="transform scale-95 opacity-0" enter-to-class="transform scale-100 opacity-100" leave-active-class="transition duration-75 ease-in" leave-from-class="transform scale-100 opacity-100" leave-to-class="transform scale-95 opacity-0">
              <MenuItems class="absolute left-0 mt-2 w-48 origin-top-left rounded-2xl bg-white shadow-lg ring-1 ring-black/5 focus:outline-none z-50 p-1">
                <MenuItem v-for="link in exploreLinks" :key="link.to" v-slot="{ active }">
                  <router-link
                    :to="link.to"
                    :class="[active ? 'bg-gray-50 text-gray-900' : 'text-gray-600', 'block w-full rounded-xl px-4 py-2.5 text-sm font-bold transition-colors']"
                  >
                    {{ link.label }}
                  </router-link>
                </MenuItem>
              </MenuItems>
            </transition>
          </HMenu>

          <div class="w-px h-6 bg-gray-200 mx-1"></div>

          <router-link
            to="/cart"
            class="group relative flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-all"
            active-class="bg-gray-100 text-gray-900"
          >
            <ShoppingBag :size="18" class="group-hover:scale-110 transition-transform" />
            Sacola
            <span
              v-if="cartStore.totalItems > 0"
              class="absolute top-1 right-2 bg-red-500 text-white text-[10px] font-black px-1.5 py-0.5 rounded-full min-w-[20px] text-center shadow-sm"
            >
              {{ cartStore.totalItems }}
            </span>
          </router-link>

          <button
            @click="handleDetectLocation"
            :disabled="locationStore.loading"
            class="ml-1 bg-[#01A66F] text-white px-4 py-2.5 rounded-full flex items-center gap-2 text-sm font-bold hover:bg-[#008f5d] transition-all hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:transform-none disabled:hover:shadow-none"
          >
            <Loader2 v-if="locationStore.loading" :size="16" class="animate-spin" />
            <MapPin v-else :size="16" />
            <span class="max-w-[100px] truncate">{{ locationStore.label }}</span>
            <ChevronDown v-if="!locationStore.loading" :size="14" class="opacity-50" />
          </button>
        </nav>
      </div>
    </div>

    <!-- Mobile Menu Overlay -->
    <div v-if="isMobileMenuOpen" class="fixed inset-0 z-[100] lg:hidden">
      <!-- Backdrop -->
      <div 
        class="fixed inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity" 
        @click="isMobileMenuOpen = false"
      ></div>
      
      <!-- Menu Content -->
      <div class="fixed inset-y-0 right-0 w-[85%] max-w-sm bg-white shadow-2xl flex flex-col pt-6 px-6 transform transition-transform duration-300">
        <button 
          @click="isMobileMenuOpen = false" 
          class="absolute top-6 right-6 p-2 bg-gray-50 rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors"
        >
          <X :size="20" />
        </button>

        <div class="flex items-center mb-10 pb-6 border-b border-gray-100">
          <img src="@/assets/logo.svg" alt="Logo" class="w-8 h-8 mr-[-4px] translate-y-[1px]" />
          <span class="text-xl font-bold text-[#01A66F] leading-none tracking-tight">uitanda.com</span>
        </div>

        <nav class="flex flex-col gap-2 text-lg font-bold text-gray-600">
          <router-link @click="isMobileMenuOpen = false" to="/quem-somos" class="px-4 py-4 rounded-2xl hover:bg-gray-50 hover:text-gray-900 flex items-center gap-4 transition-colors">
            <div class="bg-gray-100 p-2 rounded-xl text-gray-500"><Search :size="20" /></div>
            Quem Somos
          </router-link>

          <router-link @click="isMobileMenuOpen = false" to="/vitrine" class="px-4 py-4 rounded-2xl hover:bg-gray-50 hover:text-gray-900 flex items-center gap-4 transition-colors">
            <div class="bg-gray-100 p-2 rounded-xl text-gray-500"><Search :size="20" /></div>
            Vitrine
          </router-link>

          <router-link @click="isMobileMenuOpen = false" to="/vendedores" class="px-4 py-4 rounded-2xl hover:bg-gray-50 hover:text-gray-900 flex items-center gap-4 transition-colors">
            <div class="bg-gray-100 p-2 rounded-xl text-gray-500"><Search :size="20" /></div>
            Vendedores
          </router-link>

          <router-link @click="isMobileMenuOpen = false" to="/produtos" class="px-4 py-4 rounded-2xl hover:bg-gray-50 hover:text-gray-900 flex items-center gap-4 transition-colors">
            <div class="bg-gray-100 p-2 rounded-xl text-gray-500"><Search :size="20" /></div>
            Produtos
          </router-link>

          <router-link @click="isMobileMenuOpen = false" to="/comunidades" class="px-4 py-4 rounded-2xl hover:bg-gray-50 hover:text-gray-900 flex items-center gap-4 transition-colors">
            <div class="bg-gray-100 p-2 rounded-xl text-gray-500"><Search :size="20" /></div>
            Comunidades
          </router-link>
          
          <router-link @click="isMobileMenuOpen = false" to="/map" class="px-4 py-4 rounded-2xl hover:bg-gray-50 hover:text-gray-900 flex items-center gap-4 transition-colors">
            <div class="bg-gray-100 p-2 rounded-xl text-gray-500"><MapIcon :size="20" /></div>
            Mapa
          </router-link>

          <router-link @click="isMobileMenuOpen = false" to="/cart" class="px-4 py-4 rounded-2xl hover:bg-gray-50 hover:text-gray-900 flex items-center gap-4 transition-colors">
            <div class="bg-gray-100 p-2 rounded-xl text-gray-500 relative">
              <ShoppingBag :size="20" />
              <span v-if="cartStore.totalItems > 0" class="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                {{ cartStore.totalItems }}
              </span>
            </div>
            Minha Sacola
          </router-link>
        </nav>
        
        <div class="mt-auto mb-8 pt-6 border-t border-gray-100">
          <p class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 px-2">Sua Localização</p>
          <button 
            @click="handleDetectLocation(); isMobileMenuOpen = false"
            :disabled="locationStore.loading"
            class="w-full bg-[#01A66F] text-white px-5 py-4 rounded-2xl flex items-center justify-between hover:bg-[#008f5d] transition-all shadow-lg active:scale-95 disabled:opacity-70 disabled:active:scale-100"
          >
            <div class="flex items-center gap-3 truncate font-bold">
              <Loader2 v-if="locationStore.loading" :size="20" class="animate-spin" />
              <MapPin v-else :size="20" />
              <span class="truncate">{{ locationStore.label }}</span>
            </div>
            <ChevronDown v-if="!locationStore.loading" :size="18" class="opacity-50" />
          </button>
        </div>
      </div>
    </div>
  </header>
  <!-- Spacer to prevent content from jumping when header becomes fixed -->
  <div class="h-20 md:h-24"></div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap');

:deep(h1), :deep(h2), :deep(h3), span, button, a {
  font-family: 'Inter', sans-serif;
}
</style>
