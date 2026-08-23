<script setup lang="ts">
import { computed } from 'vue';
import { Star, StarHalf } from 'lucide-vue-next';

interface Props {
  rating: number;
  count?: number;
  readonly?: boolean;
  size?: number;
}

const props = withDefaults(defineProps<Props>(), {
  readonly: true,
  size: 20,
  count: 0
});

const emit = defineEmits(['rate']);

const stars = computed(() => {
  const result = [];
  for (let i = 1; i <= 5; i++) {
    if (props.rating >= i) {
      result.push(1);
    } else if (props.rating >= i - 0.5) {
      result.push(0.5);
    } else {
      result.push(0);
    }
  }
  return result;
});

const handleRate = (index: number) => {
  if (!props.readonly) {
    emit('rate', index);
  }
};
</script>

<template>
  <div class="flex items-center gap-1.5" :class="{ 'cursor-pointer': !readonly }">
    <div class="flex items-center">
      <template v-for="(star, index) in stars" :key="index">
        <Star
          v-if="star === 1"
          :size="size"
          class="text-[#FFB300] fill-[#FFB300] transition-transform hover:scale-110"
          @click="handleRate(index + 1)"
        />
        <StarHalf
          v-else-if="star === 0.5"
          :size="size"
          class="text-[#FFB300] fill-[#FFB300] transition-transform hover:scale-110"
          @click="handleRate(index + 1)"
        />
        <Star
          v-else
          :size="size"
          class="text-gray-300 transition-transform hover:scale-110"
          @click="handleRate(index + 1)"
        />
      </template>
    </div>
    <span v-if="rating > 0 && readonly" class="font-bold text-gray-700 ml-1 leading-none text-sm">{{ rating.toFixed(1) }}</span>
    <span v-if="count > 0 && readonly" class="text-xs font-medium text-gray-400 ml-1">({{ count }} avaliações)</span>
  </div>
</template>
