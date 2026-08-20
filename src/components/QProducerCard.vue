<script setup lang="ts">
interface Props {
  name: string;
  image?: string;
}

const props = defineProps<Props>();
const emit = defineEmits(['click']);
</script>

<template>
  <div 
    @click="emit('click')"
    class="flex flex-col group cursor-pointer w-full"
  >
    <div class="w-full aspect-square bg-[#d9d9d9] rounded-2xl shadow-sm overflow-hidden transition-all group-hover:ring-4 group-hover:ring-[#01A66F] relative flex flex-col justify-end">
      <img 
        v-if="image" 
        :src="image" 
        :alt="name" 
        class="absolute inset-0 w-full h-full object-cover z-0" 
      />
      <div v-else class="absolute inset-0 w-full h-full flex items-center justify-center z-0">
         <span class="text-[8px] text-gray-400 font-bold uppercase">Sem Foto</span>
      </div>
      <!-- Gradiente para escurecer o fundo atrás do texto, se tiver imagem -->
      <div v-if="image" class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
      
      <div class="relative z-20 p-2 md:p-3 text-center">
        <span class="text-[9px] md:text-[11px] font-bold text-gray-800 uppercase tracking-tighter leading-tight line-clamp-2" :class="{'text-white': image}">
          {{ name }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
