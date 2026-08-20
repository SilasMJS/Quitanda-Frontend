<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { HeartHandshake, ShieldCheck, Heart, Store, Handshake, ArrowRight, Star, Users } from 'lucide-vue-next';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';

const router = useRouter();

const values = [
  { title: 'Conexão Local', description: 'Aproximamos microempreendedores e consumidores de Teresina.', icon: Heart, color: '#01A66F' },
  { title: 'Crescimento', description: 'Apoiamos o desenvolvimento diário dos pequenos negócios.', icon: Star, color: '#2E7D32' },
  { title: 'Comércio Justo', description: 'Garantimos que o valor da venda fique com quem realmente produz.', icon: ShieldCheck, color: '#008f5d' },
  { title: 'Feito com Carinho', description: 'Valorizamos o cuidado e a dedicação por trás de cada produto.', icon: HeartHandshake, color: '#0A2A1F' }
];

const steps = [
  { title: 'Produção Dedicada', desc: 'Nossos parceiros preparam seus produtos com muito cuidado, seja na cozinha, na horta, no ateliê ou na oficina.', icon: Store },
  { title: 'Conexão Simples', desc: 'Você escolhe o que precisa pela plataforma e o pedido vai direto para as mãos do empreendedor local.', icon: Handshake },
  { title: 'Apoio à Comunidade', desc: 'Sua compra movimenta a economia do bairro e ajuda a sustentar famílias que moram perto de você.', icon: Users }
];
</script>

<template>
  <div class="min-h-screen bg-white flex flex-col font-sans">
    <Header />

    <main class="w-full flex-1">
      
      <!-- 1. Hero Section (Mais humilde e focado no microempreendedor) -->
      <section class="relative bg-gray-900 pt-32 pb-40 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div class="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1600&q=80" class="w-full h-full object-cover opacity-20 mix-blend-overlay" />
          <div class="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent"></div>
        </div>
        
        <div class="max-w-4xl mx-auto relative z-10 text-center">
          <div class="inline-flex items-center gap-2 bg-[#01A66F]/20 text-[#B2F5D1] px-5 py-2 rounded-full text-xs font-bold uppercase tracking-[0.1em] mb-8 border border-[#01A66F]/30 backdrop-blur-sm">
            <HeartHandshake :size="14" /> Uma vitrine para o talento local
          </div>
          <h1 class="text-4xl md:text-6xl font-black text-white tracking-tight mb-8 leading-[1.1]">
            Conectando você aos <br/> <span class="text-[#01A66F]">microempreendedores</span> locais.
          </h1>
          <p class="text-lg text-gray-400 font-medium leading-relaxed max-w-2xl mx-auto mb-10">
            O Quitanda.com é uma ponte simples entre quem produz com dedicação e quem busca produtos de qualidade. Apoiamos o comércio local e as famílias por trás de cada pequeno negócio.
          </p>
        </div>
      </section>

      <div class="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        
        <!-- 2. Quem Somos (Sobre o Projeto) -->
        <section class="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center -mt-20 relative z-20 mb-32">
          <div class="relative group">
            <div class="absolute -inset-4 bg-white/50 backdrop-blur-2xl rounded-[3rem] border border-white shadow-2xl -z-10 group-hover:scale-105 transition-transform duration-700"></div>
            <img 
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80" 
              class="w-full aspect-[4/5] object-cover rounded-[2.5rem] shadow-xl"
            />
            <div class="absolute -bottom-10 -right-10 bg-[#01A66F] text-white p-8 rounded-[2rem] shadow-2xl hidden md:block rotate-3">
               <p class="text-4xl font-black">100%</p>
               <p class="text-xs font-bold uppercase tracking-widest text-[#B2F5D1] mt-1">Feito com dedicação</p>
            </div>
          </div>
          
          <div class="pt-8">
            <h2 class="text-xs font-black text-[#01A66F] uppercase tracking-[0.2em] mb-4">O que nos move</h2>
            <h3 class="text-3xl md:text-5xl font-black text-gray-900 leading-[1.1] tracking-tight mb-8">
              Fortalecendo as comunidades do Piauí.
            </h3>
            <p class="text-gray-500 font-medium text-lg leading-relaxed mb-6">
              O projeto Quitanda nasceu da vontade de dar voz e visibilidade aos microempreendedores da nossa região. Sabemos dos desafios diários de quem trabalha por conta própria, seja fazendo doces, artesanato ou cultivando a terra.
            </p>
            <p class="text-gray-500 font-medium text-lg leading-relaxed mb-10">
              Nós somos uma ferramenta que facilita essa conexão. Oferecemos um espaço digital para que famílias, cozinheiros, artesãos e pequenos comerciantes vendam de forma justa, direta e sem complicações.
            </p>
            <button @click="router.push('/vendedores')" class="bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-[#01A66F] transition-all hover:shadow-xl hover:-translate-y-1 flex items-center gap-2">
              Conhecer os Empreendedores <ArrowRight :size="16" />
            </button>
          </div>
        </section>

        <!-- Como Funciona -->
        <section class="mb-32">
          <div class="text-center mb-16">
            <h2 class="text-xs font-black text-[#01A66F] uppercase tracking-[0.2em] mb-4">Nosso Modelo</h2>
            <h3 class="text-3xl md:text-5xl font-black text-gray-900 tracking-tight">Como o Quitanda ajuda</h3>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div class="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-gray-100 border-t-2 border-dashed border-gray-200 -z-10"></div>
            
            <div v-for="(step, index) in steps" :key="index" class="bg-white border border-gray-100 p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-shadow relative">
              <div class="w-16 h-16 bg-[#F0FDF4] rounded-2xl flex items-center justify-center text-[#01A66F] mb-8 border border-[#B2F5D1]">
                <component :is="step.icon" :size="32" />
              </div>
              <div class="absolute top-8 right-8 text-5xl font-black text-gray-50 opacity-50">{{ index + 1 }}</div>
              <h4 class="text-xl font-black text-gray-900 mb-3">{{ step.title }}</h4>
              <p class="text-gray-500 font-medium text-sm leading-relaxed">{{ step.desc }}</p>
            </div>
          </div>
        </section>

        <!-- Nosso Impacto -->
        <section class="mb-32 bg-gray-900 rounded-[3rem] p-10 md:p-16 lg:p-20 text-white flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden">
          <div class="absolute top-0 right-0 w-64 h-64 bg-[#01A66F]/20 rounded-full blur-[80px]"></div>
          <div class="absolute bottom-0 left-0 w-64 h-64 bg-[#B2F5D1]/10 rounded-full blur-[80px]"></div>
          
          <div class="md:w-1/2 relative z-10">
            <h2 class="text-xs font-black text-[#B2F5D1] uppercase tracking-[0.2em] mb-4">Resultado Real</h2>
            <h3 class="text-3xl md:text-4xl font-black text-white tracking-tight mb-6">Apoiando quem faz acontecer.</h3>
            <p class="text-gray-400 font-medium text-base leading-relaxed mb-0">
              Cada pedido feito na plataforma significa dinheiro circulando no seu bairro. Queremos levar dignidade e novas oportunidades de crescimento para pequenos negócios.
            </p>
          </div>
          
          <div class="md:w-1/2 grid grid-cols-2 gap-6 relative z-10 w-full">
            <div class="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-sm text-center">
               <p class="text-4xl font-black text-[#B2F5D1] mb-2">+50</p>
               <p class="text-[10px] font-bold uppercase tracking-widest text-gray-400">Famílias Apoiadas</p>
            </div>
            <div class="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-sm text-center">
               <p class="text-4xl font-black text-[#B2F5D1] mb-2">100%</p>
               <p class="text-[10px] font-bold uppercase tracking-widest text-gray-400">Lucro do Empreendedor</p>
            </div>
            <div class="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-sm text-center">
               <p class="text-4xl font-black text-[#B2F5D1] mb-2">Livre</p>
               <p class="text-[10px] font-bold uppercase tracking-widest text-gray-400">De Taxas Abusivas</p>
            </div>
            <div class="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-sm text-center">
               <p class="text-4xl font-black text-[#B2F5D1] mb-2">0</p>
               <p class="text-[10px] font-bold uppercase tracking-widest text-gray-400">Atravessadores</p>
            </div>
          </div>
        </section>

        <!-- 3. Nossos Valores -->
        <section class="mb-32">
          <div class="text-center mb-16">
            <h2 class="text-xs font-black text-[#01A66F] uppercase tracking-[0.2em] mb-4">Nossos Pilares</h2>
            <h3 class="text-3xl md:text-5xl font-black text-gray-900 tracking-tight">O que valorizamos</h3>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div v-for="value in values" :key="value.title" class="flex flex-col items-center text-center p-8 rounded-[2rem] bg-gray-50 hover:bg-white border border-transparent hover:border-gray-100 hover:shadow-2xl transition-all group">
              <div 
                class="w-20 h-20 rounded-3xl flex items-center justify-center mb-8 rotate-3 group-hover:rotate-0 group-hover:scale-110 transition-transform duration-500 shadow-md"
                :style="{ backgroundColor: value.color }"
              >
                <component :is="value.icon" :size="32" class="text-white" />
              </div>
              <h4 class="font-black text-lg text-gray-900 mb-3">{{ value.title }}</h4>
              <p class="text-gray-500 font-medium text-sm leading-relaxed">{{ value.description }}</p>
            </div>
          </div>
        </section>

      </div>
    </main>

    <Footer />
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap');
:deep(h1), :deep(h2), :deep(h3), :deep(h4), span, p, button { font-family: 'Inter', sans-serif; }
</style>
