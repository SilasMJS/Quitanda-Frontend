<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { Plus, Minus } from 'lucide-vue-next';
import InitialsAvatar from './InitialsAvatar.vue';
import { useCartStore } from '@/stores/cart';
import { useToastStore } from '@/stores/toast';

export interface CardProduct {
  produto_id: string;
  produto_vendedor_id: string;
  vendedor_id: string;
  nome: string;
  preco: number;
  imagem_url?: string;
  vendedor_nome?: string;
  tipo_unidade?: string;
  status?: string;
  estoque?: number;
}

interface Props {
  product: CardProduct;
  layout?: 'grid' | 'row';
}

const props = withDefaults(defineProps<Props>(), { layout: 'grid' });

const cartStore = useCartStore();
const toastStore = useToastStore();

const imageBroken = ref(false);
watch(() => props.product.imagem_url, () => { imageBroken.value = false; });

const quantidade = computed(() => cartStore.getQuantity(props.product.produto_vendedor_id));
const disponivel = computed(() => !props.product.status || props.product.status === 'DISPONIVEL');

const unidade = computed(() => {
  const tipos: Record<string, string> = { KG: 'kg', UNIDADE: 'unidade', LITRO: 'litro', DUZIA: 'dúzia' };
  return tipos[props.product.tipo_unidade || ''] || 'unidade';
});

const formatPrice = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

const handleAdd = () => {
  if (props.product.estoque !== undefined && quantidade.value >= props.product.estoque) {
    toastStore.info(`Estoque máximo (${props.product.estoque}) atingido.`);
    return;
  }
  cartStore.addItem(props.product);
  toastStore.success(`${props.product.nome} adicionado à sacola!`);
};

const handleRemove = () => {
  cartStore.removeItem(props.product.produto_vendedor_id);
};

const handleQuantityInput = (event: Event) => {
  const raw = parseInt((event.target as HTMLInputElement).value, 10);
  let value = Number.isFinite(raw) ? raw : 0;
  if (props.product.estoque !== undefined) value = Math.min(value, props.product.estoque);
  cartStore.setQuantity(props.product, value);
};
</script>

<template>
  <div
    v-if="layout === 'row'"
    class="bg-white rounded-[2rem] p-4 pr-6 flex items-center gap-5 shadow-sm border border-gray-100 hover:shadow-xl hover:border-[#01A66F]/30 transition-all group"
  >
    <div class="w-24 h-24 md:w-28 md:h-28 bg-gray-50 rounded-[1.5rem] overflow-hidden shrink-0 relative">
      <img
        v-if="product.imagem_url && !imageBroken"
        :src="product.imagem_url"
        :alt="product.nome"
        @error="imageBroken = true"
        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <InitialsAvatar v-else :name="product.nome" text-class="text-xl" />
      <div class="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors"></div>
    </div>

    <div class="flex-1 min-w-0 py-2">
      <p class="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
        {{ product.tipo_unidade }}<span v-if="product.estoque !== undefined"> · {{ product.estoque }} em estoque</span>
      </p>
      <h4 class="font-black text-gray-900 text-lg md:text-xl truncate mb-1">{{ product.nome }}</h4>
      <p class="font-black text-[#01A66F] text-xl md:text-2xl mt-2">{{ formatPrice(product.preco) }}</p>
    </div>

    <div v-if="!disponivel" class="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 bg-gray-100 text-gray-400">
      <span class="text-[9px] font-black uppercase">Esg.</span>
    </div>
    <div v-else-if="quantidade > 0" class="flex items-center gap-1 bg-white border border-gray-100 shadow-sm rounded-2xl p-1.5 shrink-0">
      <button @click="handleRemove" class="w-9 h-9 rounded-xl flex items-center justify-center text-[#01A66F] hover:bg-[#E8F8F0] transition-colors active:scale-90">
        <Minus :size="18" />
      </button>
      <input
        type="number"
        :value="quantidade"
        @change="handleQuantityInput"
        @click.stop
        min="1"
        :max="product.estoque"
        class="no-spinner w-10 text-center font-black text-gray-900 text-lg bg-transparent outline-none"
      />
      <button @click="handleAdd" class="w-9 h-9 rounded-xl flex items-center justify-center text-[#01A66F] hover:bg-[#E8F8F0] transition-colors active:scale-90">
        <Plus :size="18" />
      </button>
    </div>
    <button
      v-else
      @click="handleAdd"
      class="w-14 h-14 rounded-2xl flex items-center justify-center transition-all shrink-0 bg-gray-900 text-white hover:bg-[#01A66F] hover:shadow-lg hover:shadow-[#01A66F]/30 active:scale-95"
    >
      <Plus :size="24" />
    </button>
  </div>

  <div v-else class="min-w-[140px] md:min-w-0 flex-shrink-0 md:flex-shrink overflow-hidden rounded-xl shadow-sm border border-gray-100 flex flex-col group">
    <!-- Top: Image Area -->
    <div class="h-32 bg-gray-50 flex items-center justify-center relative p-2">
       <img
         v-if="product.imagem_url && !imageBroken"
         :src="product.imagem_url"
         :alt="product.nome"
         @error="imageBroken = true"
         class="h-full w-full object-contain mix-blend-multiply transition-transform group-hover:scale-105"
       />
       <InitialsAvatar v-else :name="product.nome" text-class="text-2xl" />
       <div v-if="!disponivel" class="absolute top-2 right-2 bg-gray-900/80 text-white text-[8px] font-black uppercase px-2 py-1 rounded-full">Esgotado</div>
    </div>
    <!-- Bottom: Info Area -->
    <div class="bg-[#F4FBF7] p-3 text-gray-900 flex flex-col justify-between min-h-[90px] border-t border-[#E8F8F0]">
      <div>
        <h4 class="font-bold text-xs md:text-sm mb-0.5 truncate leading-tight">{{ product.nome }}</h4>
        <p class="text-[8px] md:text-[9px] text-gray-500 truncate">{{ product.vendedor_nome }}</p>
      </div>
      <div class="flex justify-between items-end mt-2">
        <div class="flex flex-col">
          <span class="font-black text-xs md:text-sm leading-none text-[#01A66F]">{{ formatPrice(product.preco) }}</span>
          <span class="text-[8px] text-gray-400 mt-0.5">
            {{ unidade }}<span v-if="product.estoque !== undefined"> · {{ product.estoque }} disp.</span>
          </span>
        </div>

        <div v-if="disponivel && quantidade > 0" class="flex items-center gap-0.5 bg-white border border-gray-100 shadow-sm rounded-lg px-0.5 shrink-0">
          <button @click="handleRemove" class="w-6 h-6 flex items-center justify-center text-[#01A66F] hover:bg-[#E8F8F0] rounded transition-colors active:scale-90">
            <Minus :size="12" />
          </button>
          <input
            type="number"
            :value="quantidade"
            @change="handleQuantityInput"
            @click.stop
            min="1"
            :max="product.estoque"
            class="no-spinner w-7 text-center font-black text-gray-900 text-[11px] bg-transparent outline-none"
          />
          <button @click="handleAdd" class="w-6 h-6 flex items-center justify-center text-[#01A66F] hover:bg-[#E8F8F0] rounded transition-colors active:scale-90">
            <Plus :size="12" />
          </button>
        </div>
        <button
          v-else
          @click="handleAdd"
          :disabled="!disponivel"
          :class="[
            'w-7 h-7 rounded-lg flex items-center justify-center transition-all shrink-0',
            disponivel
              ? 'bg-gray-900 text-white hover:bg-[#01A66F] hover:shadow-lg hover:shadow-[#01A66F]/30 active:scale-90'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed',
          ]"
        >
          <Plus :size="16" />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.no-spinner::-webkit-outer-spin-button,
.no-spinner::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
.no-spinner {
  -moz-appearance: textfield;
  appearance: textfield;
}
</style>
