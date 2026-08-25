<script setup lang="ts">
import { Filter } from 'lucide-vue-next';

interface Category {
  id: string;
  name: string;
  icon?: string;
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
</script>

<template>
  <div class="category-scroll-container mb-12">
    <div class="flex flex-nowrap md:flex-wrap items-center gap-2 pb-2 md:pb-0 overflow-x-auto no-scrollbar">
      <div class="text-xs font-black text-gray-400 uppercase tracking-widest pr-2 shrink-0 flex items-center gap-1">
        <Filter :size="14" /> Filtrar:
      </div>
      <button
        v-for="cat in categories"
        :key="cat.id"
        @click="handleSelect(cat.id)"
        :class="[
          'px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-widest whitespace-nowrap transition-all border-2 shrink-0',
          activeCategory === cat.id
            ? 'bg-[#01A66F] border-[#01A66F] text-white shadow-md'
            : 'bg-white border-gray-100 text-gray-500 hover:border-[#B2F5D1] hover:text-gray-900'
        ]"
      >
        {{ cat.name }}
      </button>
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
