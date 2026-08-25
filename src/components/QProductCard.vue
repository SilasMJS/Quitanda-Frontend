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
    <!-- Bottom: Info Area -->
    <div class="bg-[#F4FBF7] p-3 text-gray-900 flex flex-col justify-between h-[90px] border-t border-[#E8F8F0]">
      <div>
        <h4 class="font-bold text-xs md:text-sm mb-0.5 truncate leading-tight">{{ name }}</h4>
        <p class="text-[8px] md:text-[9px] text-gray-500 truncate">{{ producer }}</p>
      </div>
      <div class="flex justify-between items-end">
        <div class="flex flex-col">
          <span class="font-black text-xs md:text-sm leading-none text-[#01A66F]">{{ price }}</span>
          <span class="text-[8px] text-gray-400 mt-0.5">maço</span>
        </div>
        <button
          @click="emit('add')"
          class="w-7 h-7 rounded-lg bg-gray-900 text-white flex items-center justify-center transition-all hover:bg-[#01A66F] hover:shadow-lg hover:shadow-[#01A66F]/30 active:scale-90"
        >
          <Plus :size="16" />
        </button>
      </div>
    </div>
  </div>
</template>
