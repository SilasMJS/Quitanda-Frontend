<script setup lang="ts">
interface Props {
  date: string;
  author: string;
  text: string;
  image?: string;
}

defineProps<Props>();
</script>

<template>
  <div class="flex flex-col group cursor-pointer">
    <div class="relative">
      <div class="w-full aspect-[4/5] bg-gray-200 rounded-2xl mb-4 shadow-sm overflow-hidden">
        <img v-if="image" :src="image" :alt="author" class="w-full h-full object-cover transition-transform group-hover:scale-105" />
      </div>
      <span class="absolute top-4 right-4 text-[10px] font-bold text-gray-500 bg-white/80 px-2 py-1 rounded-md">{{ date }}</span>
    </div>
    <p class="text-[10px] font-bold text-gray-900 mb-2 group-hover:text-[#01A66F]">Por: {{ author }}</p>
    <p class="text-xs text-gray-600 leading-tight">{{ text }}</p>
    <div class="mt-4 border-t border-gray-100 pt-4 group-hover:border-[#B2F5D1]"></div>
  </div>
</template>
