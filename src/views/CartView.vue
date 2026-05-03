<script setup lang="ts">
import { ref, computed } from 'vue';
import { Plus, Minus, Trash2, ShoppingBag } from 'lucide-vue-next';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';

const cart = ref({
  community: 'Comunidade Dirceu 2',
  producers: [
    {
      id: 1,
      name: 'Dona Raimunda',
      items: [
        { id: 1, name: 'Alface Roxa', price: 3.00, unit: 'maço', quantity: 4, image: 'https://images.unsplash.com/photo-1622206141540-5844544d3fa5?auto=format&fit=crop&w=200&h=150' },
        { id: 2, name: 'Cebolinha', price: 2.50, unit: 'maço', quantity: 2, image: 'https://images.unsplash.com/photo-1581074817532-a4233dfae139?auto=format&fit=crop&w=200&h=150' },
      ]
    },
    {
      id: 2,
      name: 'Seu Raimundo',
      items: [
        { id: 4, name: 'Tomate Cereja', price: 5.00, unit: 'bandeja', quantity: 1, image: 'https://images.unsplash.com/photo-1590779033100-9f60705a413b?auto=format&fit=crop&w=200&h=150' },
      ]
    }
  ]
});

const subtotal = computed(() => {
  return cart.value.producers.reduce((acc, producer) => {
    return acc + producer.items.reduce((pAcc, item) => pAcc + (item.price * item.quantity), 0);
  }, 0);
});

const formatPrice = (value: number) => {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};
</script>

<template>
  <div class="min-h-screen bg-gray-50 flex flex-col font-sans">
    <Header />

    <main class="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 flex-1">
      <div class="flex items-center gap-3 mb-10">
        <div class="p-3 bg-[#01A66F] text-white rounded-2xl shadow-sm">
          <ShoppingBag :size="28" />
        </div>
        <div>
          <h1 class="text-3xl font-bold text-gray-900 tracking-tight">Minha Sacola</h1>
          <p class="text-gray-500 text-sm font-medium">Você tem itens de {{ cart.producers.length }} produtores na {{ cart.community }}</p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <!-- List of Items (Left) -->
        <div class="lg:col-span-2 flex flex-col gap-8">
          <div v-for="producer in cart.producers" :key="producer.id" class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <!-- Producer Header -->
            <div class="bg-[#B2F5D1]/20 px-6 py-4 border-b border-[#B2F5D1]/30 flex justify-between items-center">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-white rounded-full border-2 border-[#01A66F] flex items-center justify-center font-bold text-[#01A66F]">
                  {{ producer.name.charAt(0) }}
                </div>
                <span class="font-bold text-gray-800 text-lg">Quitanda de {{ producer.name }}</span>
              </div>
              <span class="text-xs font-bold text-[#01A66F] bg-white px-3 py-1 rounded-full border border-[#01A66F]/20">
                PRODUTOR LOCAL
              </span>
            </div>

            <!-- Items Table/List -->
            <div class="divide-y divide-gray-50">
              <div v-for="item in producer.items" :key="item.id" class="p-6 flex flex-col sm:flex-row items-center gap-6 group hover:bg-gray-50/50 transition-colors">
                <!-- Product Info -->
                <div class="w-24 h-24 bg-gray-50 rounded-2xl overflow-hidden flex-shrink-0 p-2">
                  <img :src="item.image" :alt="item.name" class="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform" />
                </div>
                
                <div class="flex-1 text-center sm:text-left">
                  <h4 class="font-bold text-gray-900 text-lg">{{ item.name }}</h4>
                  <p class="text-sm text-gray-400 font-medium">Preço unitário: {{ formatPrice(item.price) }} / {{ item.unit }}</p>
                </div>

                <!-- Quantity Control & Subtotal -->
                <div class="flex flex-col items-center sm:items-end gap-3">
                  <div class="flex items-center bg-gray-100 rounded-xl p-1">
                    <button class="p-2 hover:bg-white hover:text-[#01A66F] rounded-lg transition-all text-gray-500">
                      <Minus :size="18" />
                    </button>
                    <span class="w-12 text-center font-bold text-gray-900 text-lg">{{ item.quantity }}</span>
                    <button class="p-2 hover:bg-white hover:text-[#01A66F] rounded-lg transition-all text-gray-500">
                      <Plus :size="18" />
                    </button>
                  </div>
                  <div class="flex items-center gap-4">
                    <p class="font-bold text-[#01A66F] text-xl">{{ formatPrice(item.price * item.quantity) }}</p>
                    <button class="text-gray-300 hover:text-red-500 transition-colors">
                      <Trash2 :size="20" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Order Summary (Right - Sticky) -->
        <div class="lg:sticky lg:top-8 flex flex-col gap-6">
          <div class="bg-[#0A2A1F] text-white rounded-3xl p-8 shadow-xl">
            <h3 class="text-xl font-bold mb-6 flex items-center gap-2">
              Resumo do Pedido
            </h3>
            
            <div class="space-y-4 mb-8">
              <div class="flex justify-between text-white/70 font-medium">
                <span>Subtotal</span>
                <span>{{ formatPrice(subtotal) }}</span>
              </div>
              <div class="flex justify-between text-white/70 font-medium">
                <span>Taxa de Reserva</span>
                <span class="text-[#34D399]">Grátis</span>
              </div>
              <div class="border-t border-white/10 pt-4 flex justify-between items-end">
                <span class="text-lg font-bold text-white/90">Total</span>
                <span class="text-3xl font-bold text-[#34D399]">{{ formatPrice(subtotal) }}</span>
              </div>
            </div>

            <div v-if="showCheckoutForm" class="space-y-4 mb-8 bg-white/10 p-4 rounded-2xl animate-fade-in">
              <div class="relative">
                <User class="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" :size="18" />
                <input v-model="checkoutForm.nome" type="text" placeholder="Seu Nome Completo" class="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder:text-white/30 focus:border-[#34D399] transition-colors" />
              </div>
              <div class="relative">
                <Phone class="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" :size="18" />
                <input v-model="checkoutForm.telefone" type="tel" placeholder="Seu Telefone" class="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder:text-white/30 focus:border-[#34D399] transition-colors" />
              </div>
            </div>

            <button @click="handleFinalizar" :disabled="loading" class="w-full bg-[#34D399] hover:bg-[#2bc48a] text-[#0A2A1F] py-4 rounded-2xl font-black text-lg shadow-lg transition-all transform hover:-translate-y-1 active:scale-95 mb-4 disabled:opacity-50">
              {{ showCheckoutForm ? (loading ? 'RESERVANDO...' : 'CONFIRMAR AGORA') : 'FINALIZAR RESERVA' }}
            </button>
            
            <p class="text-[10px] text-center text-white/40 uppercase font-black tracking-widest">
              Pagamento na retirada
            </p>
          </div>

          <!-- Benefits/Info -->
          <div class="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
            <div class="flex items-center gap-4 text-gray-600">
              <div class="w-10 h-10 bg-[#B2F5D1] rounded-full flex items-center justify-center text-[#01A66F]">
                <MapPin :size="20" />
              </div>
              <div>
                <p class="text-sm font-bold text-gray-900">Ponto de Retirada</p>
                <p class="text-xs">{{ cart.community }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <Footer />
  </div>
</template>

<style scoped>
.text-shadow-sm {
  text-shadow: 0 1px 2px rgba(0,0,0,0.1);
}
</style>
