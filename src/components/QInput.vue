<script setup lang="ts">
interface Props {
  modelValue: string;
  label?: string;
  placeholder?: string;
  type?: 'text' | 'password' | 'tel' | 'email';
  icon?: any;
  error?: string;
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
});

const emit = defineEmits(['update:modelValue']);

const onInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit('update:modelValue', target.value);
};
</script>

<template>
  <div class="w-full mb-5">
    <label v-if="label" class="block text-sm font-semibold text-gray-700 mb-2">
      {{ label }}
    </label>
    
    <div 
      class="relative flex items-center bg-gray-50 border border-gray-200 rounded-xl px-4 transition-all duration-200 focus-within:border-green-600 focus-within:ring-1 focus-within:ring-green-600"
      :class="{ 'border-red-500 focus-within:border-red-500 focus-within:ring-red-500': error }"
    >
      <slot name="icon"></slot>
      
      <input
        :type="type"
        :value="modelValue"
        @input="onInput"
        :placeholder="placeholder"
        class="flex-1 py-4 bg-transparent outline-none text-gray-800 placeholder-gray-400 text-base"
        v-bind="$attrs"
      />
    </div>
    
    <span v-if="error" class="text-xs text-red-500 mt-1 block">
      {{ error }}
    </span>
  </div>
</template>
