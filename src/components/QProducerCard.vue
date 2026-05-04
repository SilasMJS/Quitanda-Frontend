<script setup lang="ts">
interface Props {
  name: string;
  image?: string;
}

defineProps<Props>();
</script>

<template>
  <div class="flex flex-col items-center gap-2 group cursor-pointer w-full">
    <div class="w-full aspect-square bg-gray-100 rounded-2xl shadow-sm overflow-hidden transition-all group-hover:ring-4 group-hover:ring-[#B2F5D1] border border-gray-50">
      <img 
        v-if="image" 
        :src="image" 
        :alt="name" 
        class="w-full h-full object-cover" 
      />
      <div v-else class="w-full h-full flex items-center justify-center bg-gray-50">
         <span class="text-[8px] text-gray-300 font-bold uppercase">Sem Foto</span>
      </div>
    </div>
    <span class="text-[10px] md:text-[11px] font-bold text-gray-600 group-hover:text-[#01A66F] text-center leading-tight line-clamp-1">
      {{ name }}
    </span>
  </div>
</template>

<style scoped>
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
