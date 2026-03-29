<script setup lang="ts">
import { Search } from 'lucide-vue-next';

interface Props {
  modelValue: string;
  placeholder?: string;
  showFilter?: boolean;
}

defineProps<Props>();
const emit = defineEmits(['update:modelValue', 'filter']);

const onInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit('update:modelValue', target.value);
};
</script>

<template>
  <div class="flex flex-col md:flex-row gap-3 md:gap-4 mb-8 md:mb-12">
    <!-- Slot para o Dropdown de Comunidades (Home) -->
    <slot name="prefix"></slot>

    <div class="flex-1 relative">
      <div class="flex gap-3 md:gap-4">
        <div class="flex-1 relative">
          <input 
            type="text" 
            :value="modelValue"
            @input="onInput"
            :placeholder="placeholder || 'Pesquisar'"
            class="w-full bg-[#B2F5D1] border-none rounded-lg py-3 pl-10 md:pl-12 pr-4 focus:ring-1 focus:ring-[#01A66F] outline-none text-[#01A66F] placeholder-[#01A66F]/60 text-sm md:text-base"
          />
          <Search class="absolute left-3 md:left-4 top-3 text-[#01A66F]" :size="20" />
        </div>
        
        <!-- Botão de Filtro Opcional (Community) -->
        <button 
          v-if="showFilter" 
          @click="emit('filter')"
          class="bg-[#B2F5D1] text-[#01A66F] p-3 rounded-lg hover:bg-[#a1eec4] transition-colors"
        >
          <slot name="filter-icon"></slot>
        </button>
      </div>
    </div>
  </div>
</template>
