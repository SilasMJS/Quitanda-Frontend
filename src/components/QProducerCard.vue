<script setup lang="ts">
import { ref, watch } from 'vue';
import InitialsAvatar from './InitialsAvatar.vue';

interface Props {
  name: string;
  image?: string;
}

const props = defineProps<Props>();
const emit = defineEmits(['click']);

const imageBroken = ref(false);
watch(() => props.image, () => { imageBroken.value = false; });
</script>

<template>
  <div 
    @click="emit('click')"
    class="flex flex-col group cursor-pointer w-full"
  >
    <div class="w-full aspect-square bg-[#d9d9d9] rounded-2xl shadow-sm overflow-hidden transition-all group-hover:ring-4 group-hover:ring-[#01A66F] relative flex flex-col justify-end">
      <img
        v-if="image && !imageBroken"
        :src="image"
        :alt="name"
        @error="imageBroken = true"
        class="absolute inset-0 w-full h-full object-cover z-0"
      />
      <div v-else class="absolute inset-0 w-full h-full z-0">
        <InitialsAvatar :name="name" text-class="text-3xl md:text-5xl" />
      </div>
      <!-- Banner clarinho para o nome do vendedor -->
      <div class="absolute bottom-0 left-0 right-0 z-20 p-2 md:p-3 text-center bg-white/90 backdrop-blur-md border-t border-white/20">
        <span class="text-[9px] md:text-[11px] font-black text-[#01A66F] uppercase tracking-tighter leading-tight line-clamp-2">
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
