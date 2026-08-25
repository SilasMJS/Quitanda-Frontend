<script setup lang="ts">
import QProductCard, { type CardProduct } from './QProductCard.vue';

interface Props {
  products: CardProduct[];
}

defineProps<Props>();
</script>

<template>
  <div class="flex md:grid md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8 overflow-x-auto md:overflow-visible pb-4 md:pb-0 scrollbar-hide">
    <QProductCard
      v-for="product in products"
      :key="product.produto_vendedor_id"
      :product="product"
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
