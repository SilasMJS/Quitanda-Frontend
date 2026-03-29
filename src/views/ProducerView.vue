<script setup lang="ts">
import { ref } from 'vue';
import { MapPin, ChevronLeft, Plus, Minus } from 'lucide-vue-next';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import QBanner from '@/components/QBanner.vue';
import QSectionTitle from '@/components/QSectionTitle.vue';
import QActivityCard from '@/components/QActivityCard.vue';

const categories = ['Legumes', 'Verduras', 'Frutas'];
const activeCategory = ref('Legumes');

const products = [
  { id: 1, name: 'Alface Roxa', category: 'Verdura', price: 'R$ 3,00', unit: 'maço', image: 'https://images.unsplash.com/photo-1622206141540-5844544d3fa5?auto=format&fit=crop&w=200&h=150' },
  { id: 2, name: 'Alface Roxa', category: 'Verdura', price: 'R$ 3,00', unit: 'maço', image: 'https://images.unsplash.com/photo-1622206141540-5844544d3fa5?auto=format&fit=crop&w=200&h=150' },
  { id: 3, name: 'Alface Roxa', category: 'Verdura', price: 'R$ 3,00', unit: 'maço', image: 'https://images.unsplash.com/photo-1622206141540-5844544d3fa5?auto=format&fit=crop&w=200&h=150' },
];

const activities = [
  { id: 1, date: '28/03/2026', author: 'Dona Raimunda', text: 'Hoje a colheita de alface está maravilhosa! Tudo fresquinho para vocês.' },
  { id: 2, date: '25/03/2026', author: 'Dona Raimunda', text: 'Novas mudas de coentro acabaram de ser plantadas. Em breve teremos mais!' },
];
</script>

<template>
  <div class="min-h-screen bg-white flex flex-col font-sans">
    <Header />

    <main class="max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-1">
      <!-- Producer Profile Header -->
      <section class="mb-8">
        <QBanner 
          image="https://images.unsplash.com/photo-1595113316349-9fa4eb24f884?auto=format&fit=crop&w=1200&q=80"
          height="h-[200px] md:h-[300px]"
          :overlay="false"
        />
        <div class="mt-6">
          <h1 class="text-3xl font-bold text-gray-900">Dona Raimunda</h1>
          <div class="flex flex-wrap gap-4 mt-2 text-sm text-gray-500 font-semibold">
            <span>Disponível de Segunda à Sábado</span>
            <span class="flex items-center gap-1 text-[#01A66F]">
              Em <router-link to="/community/dirceu" class="underline">Horta Dirceu</router-link>
            </span>
          </div>
        </div>
      </section>

      <!-- Sobre Mim -->
      <section class="mb-12">
        <QSectionTitle title="Sobre Mim" />
        <p class="text-gray-600 leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed fermentum ut quam quis tempus. Vestibulum nec pellentesque neque, non cursus massa. Phasellus eu erat gravida, placerat nisi id, volutpat risus.
        </p>
      </section>

      <!-- Categorias e Produtos -->
      <section class="bg-[#B2F5D1]/30 rounded-3xl p-6 md:p-8">
        <div class="flex gap-6 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          <button 
            v-for="cat in categories" 
            :key="cat"
            @click="activeCategory = cat"
            :class="[
              'text-lg font-bold transition-colors whitespace-nowrap',
              activeCategory === cat ? 'text-[#01A66F] border-b-2 border-[#01A66F]' : 'text-gray-400 hover:text-gray-600'
            ]"
          >
            {{ cat }}
          </button>
        </div>

        <div class="flex flex-col gap-4">
          <div 
            v-for="product in products" 
            :key="product.id"
            class="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer group"
          >
            <div class="w-20 h-20 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0">
              <img :src="product.image" :alt="product.name" class="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform" />
            </div>
            <div class="flex-1">
              <h4 class="font-bold text-gray-900">{{ product.name }}</h4>
              <p class="text-xs text-gray-400">{{ product.category }}</p>
            </div>
            <div class="text-right">
              <p class="font-bold text-[#01A66F]">{{ product.price }}</p>
              <p class="text-[10px] text-gray-400 uppercase font-bold">{{ product.unit }}</p>
            </div>
            <button class="bg-[#34D399] text-white p-2 rounded-lg hover:bg-[#2bc48a] transition-colors">
              <Plus :size="20" />
            </button>
          </div>
        </div>
      </section>

      <!-- Postagens / Atividades -->
      <section class="mt-16">
        <QSectionTitle title="Atividades Recentes" />
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <QActivityCard 
            v-for="act in activities" 
            :key="act.id" 
            v-bind="act"
          />
        </div>
      </section>
    </main>

    <Footer />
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
