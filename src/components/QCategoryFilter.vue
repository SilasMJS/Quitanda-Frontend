<script setup lang="ts">
import { ShoppingBasket, Apple, Carrot, Leaf, Cookie, Cake, Egg, Milk, Package, Sprout } from 'lucide-vue-next';

interface Category {
  id: string;
  name: string;
  icon: string;
  color?: string;
}

const props = defineProps<{
  categories: Category[];
  activeCategory?: string;
}>();

const emit = defineEmits(['select']);

const handleSelect = (id: string) => {
  emit('select', id);
};

// Icone profissional (lucide) por categoria, escolhido pelo nome - com um
// fallback generico pra qualquer categoria nova que o admin cadastrar.
const getCategoryIcon = (name: string) => {
  const n = (name || '').toLowerCase();
  if (n === 'todos' || n === 'todas') return ShoppingBasket;
  if (n.includes('fruta')) return Apple;
  if (n.includes('legume')) return Carrot;
  if (n.includes('verdura') || n.includes('folha') || n.includes('hortali')) return Leaf;
  if (n.includes('doce') || n.includes('guloseima')) return Cookie;
  if (n.includes('bolo') || n.includes('confeitaria') || n.includes('padaria') || n.includes('pão') || n.includes('pao')) return Cake;
  if (n.includes('artesan')) return Package;
  if (n.includes('ovo')) return Egg;
  if (n.includes('leite') || n.includes('laticín') || n.includes('laticin')) return Milk;
  return Sprout;
};
</script>

<template>
  <div class="category-scroll-container mb-12">
    <div class="flex flex-nowrap md:flex-wrap justify-start md:justify-center gap-4 md:gap-8 pb-4 md:pb-0 overflow-x-auto no-scrollbar">
      <div 
        v-for="cat in categories" 
        :key="cat.id"
        @click="handleSelect(cat.id)"
        class="flex flex-col items-center cursor-pointer group min-w-[80px]"
      >
        <div 
          class="w-16 h-16 md:w-20 md:h-20 rounded-2xl mb-2 flex items-center justify-center transition-all duration-300 shadow-sm border-2"
          :class="[
            activeCategory === cat.id 
              ? 'bg-[#B2F5D1] border-[#01A66F] scale-105' 
              : 'bg-white border-gray-100 group-hover:border-[#B2F5D1] group-hover:bg-gray-50'
          ]"
        >
          <component
            :is="getCategoryIcon(cat.name)"
            :size="26"
            :class="activeCategory === cat.id ? 'text-[#01A66F]' : 'text-gray-400 group-hover:text-gray-600'"
            class="md:w-8 md:h-8"
          />
        </div>
        <span 
          class="text-[10px] md:text-xs font-bold uppercase tracking-wider text-center transition-colors"
          :class="activeCategory === cat.id ? 'text-[#01A66F]' : 'text-gray-500 group-hover:text-gray-700'"
        >
          {{ cat.name }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.category-scroll-container {
  width: 100%;
}

.no-scrollbar::-webkit-scrollbar {
  display: none;
}

.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
