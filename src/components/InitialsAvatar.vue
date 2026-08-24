<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  name: string;
  textClass?: string;
  bgClass?: string;
}

const props = withDefaults(defineProps<Props>(), {
  textClass: 'text-2xl',
  bgClass: 'bg-[#E8F8F0]',
});

const initials = computed(() => {
  if (!props.name) return 'Q';
  const partes = props.name.trim().split(/\s+/).filter(Boolean);
  if (partes.length >= 2) {
    return (partes[0][0] + partes[1][0]).toUpperCase();
  }
  return partes[0].substring(0, 2).toUpperCase();
});
</script>

<template>
  <div :class="['w-full h-full flex items-center justify-center', bgClass]">
    <span :class="['font-black text-[#01A66F]', textClass]">{{ initials }}</span>
  </div>
</template>
