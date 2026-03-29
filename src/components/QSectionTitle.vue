<script setup lang="ts">
interface Props {
  title: string;
  center?: boolean;
}

withDefaults(defineProps<Props>(), {
  center: false
});
</script>

<template>
  <h2 
    class="text-lg md:text-xl font-bold text-gray-900 mb-8"
    :class="{ 'text-center': center, 'text-center md:text-left': !center }"
  >
    {{ title }}
  </h2>
</template>
