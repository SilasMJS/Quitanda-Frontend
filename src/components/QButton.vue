<script setup lang="ts">
interface Props {
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'outline';
  loading?: boolean;
  disabled?: boolean;
}

withDefaults(defineProps<Props>(), {
  type: 'button',
  variant: 'primary',
  loading: false,
  disabled: false,
});
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    class="w-full py-4 px-6 rounded-xl font-bold transition-all duration-200 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
    :class="{
      'bg-[#2E7D32] text-white hover:bg-green-800 shadow-md hover:shadow-lg': variant === 'primary',
      'bg-orange-500 text-white hover:bg-orange-600 shadow-md': variant === 'secondary',
      'bg-transparent border-2 border-green-700 text-green-700 hover:bg-green-50': variant === 'outline',
    }"
  >
    <span v-if="loading" class="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></span>
    <slot v-else></slot>
  </button>
</template>
