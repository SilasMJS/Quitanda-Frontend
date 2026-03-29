<script setup lang="ts">
import { Plus } from 'lucide-vue-next';

interface Props {
  name: string;
  producer: string;
  price: string;
  image: string;
}

defineProps<Props>();
</script>

<template>
  <div class="min-w-[160px] md:min-w-0 flex-shrink-0 md:flex-shrink overflow-hidden rounded-2xl shadow-sm border border-gray-100 flex flex-col group">
    <div class="h-28 md:h-40 bg-gray-50 flex items-center justify-center p-4">
      <img :src="image" :alt="name" class="h-full w-full object-contain mix-blend-multiply transition-transform group-hover:scale-105" />
    </div>
    <div class="bg-[#01A66F] p-3 md:p-4 text-white">
      <h4 class="font-bold text-[11px] md:text-sm mb-0.5 truncate">{{ name }}</h4>
      <p class="text-[8px] md:text-[10px] opacity-80 mb-2 md:mb-4 truncate">{{ producer }}</p>
      <div class="flex justify-between items-center">
        <span class="font-bold text-[11px] md:text-sm">{{ price }}</span>
        <button class="w-6 h-6 md:w-8 md:h-8 rounded-lg border border-white flex items-center justify-center hover:bg-white/10 transition-colors">
          <Plus :size="14" />
        </button>
      </div>
    </div>
  </div>
</template>
