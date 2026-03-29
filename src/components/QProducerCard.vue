<script setup lang="ts">
interface Props {
  name: string;
  image?: string;
}

defineProps<Props>();
</script>

<template>
  <div class="flex flex-col items-center gap-2 group cursor-pointer">
    <div class="w-full aspect-square bg-gray-200 rounded-xl shadow-sm transition-all group-hover:ring-4 group-hover:ring-[#B2F5D1]">
      <img v-if="image" :src="image" :alt="name" class="w-full h-full object-cover rounded-xl" />
    </div>
    <span class="text-[9px] md:text-[10px] font-bold text-gray-500 group-hover:text-[#01A66F] text-center">{{ name }}</span>
  </div>
</template>
