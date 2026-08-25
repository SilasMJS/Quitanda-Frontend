<script setup lang="ts">
import { getImageUrl } from '@/services/api';
import { reactive, ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { ShoppingCart, Trash2, Plus, Minus, CreditCard, ChevronLeft, CheckCircle2, X } from 'lucide-vue-next';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import InitialsAvatar from '@/components/InitialsAvatar.vue';
import { useCartStore } from '@/stores/cart';
import { useToastStore } from '@/stores/toast';
import { pedidoService } from '@/services/produtos';

const router = useRouter();
const cartStore = useCartStore();
const toastStore = useToastStore();
const brokenCartImages = reactive<Record<string, boolean>>({});

const isCheckoutModalOpen = ref(false);
const isSuccessModalOpen = ref(false);
const loading = ref(false);

const form = ref({
  nome: '',
  telefone: '',
  forma_pagamento: 'PIX',
  data_retirada: '',
  observacao: ''
});

const formatPrice = (value: number) => {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
};

const formatPhone = (e: Event) => {
  let v = (e.target as HTMLInputElement).value;
  v = v.replace(/\D/g, "");
  if (v.length > 11) v = v.substring(0, 11);

  if (v.length > 2) {
    v = v.replace(/^(\d{2})(\d)/g, "($1) $2");
  }
  if (v.length > 9) {
    v = v.replace(/(\d)(\d{4})$/, "$1-$2");
  }
  form.value.telefone = v;
};

// Telefone brasileiro valido: DDD (2 digitos) + numero fixo (8 digitos)
// ou celular (9 digitos, comecando com 9).
const isTelefoneValido = (telefone: string) => {
  const digitos = telefone.replace(/\D/g, '');
  return /^\d{2}(\d{8}|9\d{8})$/.test(digitos);
};

const handleFinalizeReservation = async () => {
  if (!form.value.nome || !form.value.telefone || !form.value.data_retirada) {
    toastStore.info('Preencha todos os campos, incluindo a data e hora de retirada.');
    return;
  }

  if (!isTelefoneValido(form.value.telefone)) {
    toastStore.info('Informe um telefone válido, com DDD. Ex: (86) 99999-9999.');
    return;
  }

  loading.value = true;
  try {
    // Agrupa itens enviando o ID da relação produto-vendedor exigido pelo backend
    const itens = cartStore.items.map(item => ({
      produto_vendedor_id: item.produto_vendedor_id,
      quantidade: item.quantidade
    }));

    await pedidoService.criarPublico({
      nome: form.value.nome,
      telefone: form.value.telefone,
      forma_pagamento: form.value.forma_pagamento,
      data_retirada: new Date(form.value.data_retirada).toISOString(),
      observacao: form.value.observacao,
      itens
    });

    isCheckoutModalOpen.value = false;
    isSuccessModalOpen.value = true;
    cartStore.clearCart();
  } catch (error: any) {
    console.error('Erro ao realizar reserva:', error);
    const msg = error?.response?.data?.detail || error?.response?.data?.mensagem
      || 'Erro ao processar sua reserva. Tente novamente.';
    toastStore.error(msg);
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="min-h-screen bg-white flex flex-col font-sans">
    <Header />

    <main class="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 flex-1">
      <div class="flex flex-col lg:flex-row gap-16">
        
        <!-- Lista de Itens -->
        <div class="flex-1">
          <div class="flex items-center gap-4 mb-12">
            <button @click="router.back()" class="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
              <ChevronLeft :size="24" />
            </button>
            <h1 class="text-3xl font-black text-gray-800 uppercase tracking-tighter">Minha Sacola</h1>
          </div>

          <div v-if="cartStore.items.length === 0" class="text-center py-20 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-100">
            <ShoppingCart :size="48" class="mx-auto text-gray-300 mb-4" />
            <p class="text-gray-400 font-bold uppercase tracking-widest">Sua sacola está vazia</p>
            <router-link to="/" class="mt-6 inline-block bg-[#01A66F] text-white px-8 py-3 rounded-2xl font-bold hover:bg-[#008f5d] transition-all">
              VOLTAR ÀS COMPRAS
            </router-link>
          </div>

          <div v-else class="space-y-6">
            <div v-for="item in cartStore.items" :key="`${item.produto_id}-${item.vendedor_id}`" class="flex items-center gap-6 p-6 bg-white border border-gray-100 rounded-[2rem] hover:shadow-xl transition-all duration-300">
              <div class="w-24 h-24 rounded-2xl overflow-hidden shrink-0">
                <img
                  v-if="item.imagem_url && !brokenCartImages[`${item.produto_id}-${item.vendedor_id}`]"
                  :src="getImageUrl(item.imagem_url)"
                  @error="brokenCartImages[`${item.produto_id}-${item.vendedor_id}`] = true"
                  class="w-full h-full object-cover"
                />
                <InitialsAvatar v-else :name="item.nome" text-class="text-lg" />
              </div>
              <div class="flex-1">
                <h3 class="font-black text-gray-800 text-lg uppercase tracking-tight">{{ item.nome }}</h3>
                <p class="text-xs text-gray-400 font-bold uppercase">{{ item.vendedor_nome || 'Quitanda Local' }}</p>
                <p class="text-[#01A66F] font-black text-xl mt-1">{{ formatPrice(item.preco) }}</p>
              </div>
              
              <div class="flex items-center gap-4 bg-gray-50 p-2 rounded-2xl">
                <button @click="cartStore.removeItem(item.produto_vendedor_id)" class="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-red-500">
                  <Minus :size="18" />
                </button>
                <span class="font-black text-gray-700 min-w-[20px] text-center">{{ item.quantidade }}</span>
                <button @click="cartStore.addItem(item)" class="w-8 h-8 flex items-center justify-center text-[#01A66F]">
                  <Plus :size="18" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Resumo -->
        <div v-if="cartStore.items.length > 0" class="w-full lg:w-[400px]">
          <div class="bg-gray-900 text-white rounded-[3rem] p-10 shadow-2xl sticky top-8">
            <h2 class="text-xl font-black uppercase tracking-widest mb-10 border-b border-white/10 pb-6">Resumo</h2>
            
            <div class="space-y-4 mb-10">
              <div class="flex justify-between text-gray-400 font-bold uppercase text-xs">
                <span>Subtotal</span>
                <span>{{ formatPrice(cartStore.totalPrice) }}</span>
              </div>
              <div class="flex justify-between text-gray-400 font-bold uppercase text-xs">
                <span>Taxa de Reserva</span>
                <span class="text-[#01A66F]">GRÁTIS</span>
              </div>
              <div class="flex justify-between text-2xl font-black pt-6 border-t border-white/10">
                <span>TOTAL</span>
                <span class="text-[#01A66F]">{{ formatPrice(cartStore.totalPrice) }}</span>
              </div>
            </div>

            <button 
              @click="isCheckoutModalOpen = true"
              class="w-full bg-[#01A66F] text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-[#008f5d] transition-all shadow-lg active:scale-95"
            >
              RESERVAR AGORA
            </button>
            
            <p class="text-[10px] text-gray-500 text-center mt-6 uppercase font-bold tracking-tighter">
              A reserva será enviada diretamente para o produtor
            </p>
          </div>
        </div>
      </div>
    </main>

    <!-- Modal de Checkout -->
    <div v-if="isCheckoutModalOpen" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
       <div class="absolute inset-0 bg-black/80 backdrop-blur-sm" @click="isCheckoutModalOpen = false"></div>
       <div class="relative bg-white w-full max-w-lg rounded-[3rem] p-10 shadow-2xl overflow-hidden">
          <button @click="isCheckoutModalOpen = false" class="absolute top-6 right-6 p-2 text-gray-400 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">
            <X :size="24" />
          </button>
          <div class="flex items-center gap-4 mb-8 pr-12">
             <div class="bg-[#B2F5D1] p-3 rounded-2xl text-[#01A66F]">
                <ShoppingCart :size="24" />
             </div>
             <h2 class="text-2xl font-black text-gray-800 uppercase tracking-tighter">Finalizar Reserva</h2>
          </div>

          <div class="space-y-6">
             <div>
                <label class="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Seu Nome</label>
                <input v-model="form.nome" type="text" placeholder="Como quer ser chamado?" class="w-full bg-gray-50 border-none rounded-2xl p-4 outline-none focus:ring-2 focus:ring-[#01A66F] transition-all" />
             </div>
             <div>
                <label class="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Seu Telefone / WhatsApp</label>
                <input v-model="form.telefone" @input="formatPhone" type="tel" inputmode="numeric" maxlength="15" placeholder="(00) 00000-0000" class="w-full bg-gray-50 border-none rounded-2xl p-4 outline-none focus:ring-2 focus:ring-[#01A66F] transition-all" />
             </div>
             <div>
                <label class="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Quando vai retirar?</label>
                <input v-model="form.data_retirada" type="datetime-local" class="w-full bg-gray-50 border-none rounded-2xl p-4 outline-none focus:ring-2 focus:ring-[#01A66F] transition-all" />
             </div>
             <div>
                <label class="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Observações / Recado pro vendedor (Opcional)</label>
                <textarea v-model="form.observacao" placeholder="Ex: Por favor, escolher as frutas mais maduras." class="w-full bg-gray-50 border-none rounded-2xl p-4 outline-none focus:ring-2 focus:ring-[#01A66F] transition-all" rows="2"></textarea>
             </div>
             <div>
                <label class="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Forma de Pagamento</label>
                <div class="grid grid-cols-2 gap-4">
                   <button 
                     v-for="op in ['PIX', 'DINHEIRO']" 
                     :key="op"
                     @click="form.forma_pagamento = op"
                     :class="form.forma_pagamento === op ? 'bg-[#01A66F] text-white' : 'bg-gray-50 text-gray-400'"
                     class="py-4 rounded-2xl font-black text-xs transition-all uppercase tracking-widest"
                   >
                     {{ op }}
                   </button>
                </div>
             </div>

             <button 
               @click="handleFinalizeReservation"
               :disabled="loading"
               class="w-full bg-gray-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-black transition-all shadow-xl mt-4 flex items-center justify-center gap-3 disabled:opacity-50"
             >
                <span v-if="loading">PROCESSANDO...</span>
                <span v-else>CONFIRMAR RESERVA</span>
             </button>
          </div>
       </div>
    </div>

    <!-- Modal de Sucesso -->
    <div v-if="isSuccessModalOpen" class="fixed inset-0 z-[110] flex items-center justify-center p-4">
       <div class="absolute inset-0 bg-[#01A66F]/95"></div>
       <div class="relative text-center text-white max-w-md">
          <CheckCircle2 :size="80" class="mx-auto mb-8 animate-bounce" />
          <h2 class="text-4xl font-black uppercase tracking-tighter mb-4">Reserva Enviada!</h2>
          <p class="text-white/80 font-bold mb-10 leading-relaxed">
            Seu pedido foi encaminhado para o produtor. Em breve ele entrará em contato via WhatsApp.
          </p>
          <button 
            @click="isSuccessModalOpen = false; router.push('/')"
            class="bg-white text-[#01A66F] px-12 py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-gray-100 transition-all shadow-2xl"
          >
            VOLTAR AO INÍCIO
          </button>
       </div>
    </div>

    <Footer />
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap');

:deep(h1), :deep(h2), :deep(h3), span, input, button {
  font-family: 'Inter', sans-serif;
}
</style>
