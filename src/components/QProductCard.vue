<script setup lang="ts">
import { ref, watch } from 'vue';
import { Plus } from 'lucide-vue-next';
import InitialsAvatar from './InitialsAvatar.vue';

interface Props {
  name: string;
  producer: string;
  price: string;
  image?: string;
}

const props = defineProps<Props>();
const emit = defineEmits(['add']);

const imageBroken = ref(false);
watch(() => props.image, () => { imageBroken.value = false; });
</script>

<template>
  <div class="min-w-[140px] md:min-w-0 flex-shrink-0 md:flex-shrink overflow-hidden rounded-xl shadow-sm border border-gray-100 flex flex-col group">
    <!-- Top: Image Area -->
    <div class="h-32 bg-gray-50 flex items-center justify-center relative p-2">
       <img
         v-if="image && !imageBroken"
         :src="image"
         :alt="name"
         @error="imageBroken = true"
         class="h-full w-full object-contain mix-blend-multiply transition-transform group-hover:scale-105"
       />
       <InitialsAvatar v-else :name="name" text-class="text-2xl" />
    </div>
    <!-- Bottom: Green Area -->
    <div class="bg-[#01A66F] p-3 text-white flex flex-col justify-between h-[90px]">
      <div>
        <h4 class="font-bold text-xs md:text-sm mb-0.5 truncate leading-tight">{{ name }}</h4>
        <p class="text-[8px] md:text-[9px] opacity-90 truncate">{{ producer }}</p>
      </div>
      <div class="flex justify-between items-end">
        <div class="flex flex-col">
          <span class="font-bold text-xs md:text-sm leading-none">{{ price }}</span>
          <span class="text-[8px] opacity-75 mt-0.5">maço</span>
        </div>
        <button 
          @click="emit('add')"
          class="w-6 h-6 rounded-md border border-white/40 flex items-center justify-center hover:bg-white/20 transition-colors"
        >
          <Plus :size="16" />
        </button>
      </div>
    </div>
  </div>
</template>
