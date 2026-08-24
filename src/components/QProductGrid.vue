<script setup lang="ts">
import QProductCard from './QProductCard.vue';

interface Product {
  id: number | string;
  name: string;
  producer: string;
  price: string;
  image?: string;
}

interface Props {
  products: Product[];
}

defineProps<Props>();
const emit = defineEmits(['add-to-cart']);
</script>

<template>
  <div class="flex md:grid md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8 overflow-x-auto md:overflow-visible pb-4 md:pb-0 scrollbar-hide">
    <QProductCard 
      v-for="product in products" 
      :key="product.id" 
      v-bind="product"
      @add="emit('add-to-cart', product)"
    />
  </div>
</template>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
