<script setup lang="ts">
import { useRouter } from 'vue-router';
import { HeartHandshake, Store, Handshake, Users, ArrowRight, GraduationCap } from 'lucide-vue-next';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import InitialsAvatar from '@/components/InitialsAvatar.vue';
import hortasHero from '@/assets/imgs/hortas-comunitarias.jpg';

const router = useRouter();

const steps = [
  { title: 'Comércio Local', desc: 'Produtores, mercadinhos e pequenos comércios das comunidades de Teresina cadastram o que vendem: hortaliças, doces, artesanato e muito mais.', icon: Store },
  { title: 'Vitrine Digital', desc: 'Cada comunidade tem sua própria vitrine, com os produtos de todos os vendedores dali reunidos num só lugar.', icon: Handshake },
  { title: 'Compra Direta', desc: 'Você escolhe o que precisa e o pedido vai direto para o vendedor, sem intermediários.', icon: Users },
];

const equipe = [
  { nome: 'Maria Mislene Rosado de Sousa Veras', papel: 'Orientação do projeto' },
  { nome: 'Simone Magalhães', papel: 'Orientação do projeto' },
  { nome: 'Liana Siqueira do Nascimento Marreiro Tomaz', papel: 'Orientação do projeto' },
  { nome: 'Ana Keuly Luz Bezerra', papel: 'Orientação do projeto' },
  { nome: 'Ester Maria Silva Santos', papel: 'Bolsista do projeto' },
  { nome: 'Silas Malaquias de Jesus Silva', papel: 'Desenvolvimento' },
  { nome: 'Renan de Almeida Lira', papel: 'Desenvolvimento' },
];
</script>

<template>
  <div class="min-h-screen bg-white flex flex-col font-sans">
    <Header />

    <main class="w-full flex-1">

      <!-- Hero -->
      <section class="pt-16 pb-20 px-4 sm:px-6 lg:px-8 border-b border-[#E8F8F0] relative overflow-hidden">
        <div class="absolute inset-0">
          <img :src="hortasHero" alt="Voluntários e produtoras das hortas comunitárias" class="w-full h-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-white/10"></div>
        </div>

        <div class="max-w-3xl mx-auto relative z-10 text-center">
          <div class="inline-flex items-center gap-2 bg-white text-[#01A66F] px-5 py-2 rounded-full text-xs font-black uppercase tracking-[0.1em] mb-8 border border-[#B2F5D1] shadow-sm">
            <GraduationCap :size="14" /> Projeto de extensão · IFPI Campus Teresina Central
          </div>
          <div class="bg-white/60 backdrop-blur-2xl backdrop-saturate-50 rounded-[2rem] px-6 py-8 md:px-10 md:py-10 shadow-sm">
            <h1 class="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-6 leading-[1.15]">
              Conectando você aos <span class="text-[#01A66F]">microempreendedores locais</span> de Teresina.
            </h1>
            <p class="text-lg text-gray-600 font-medium leading-relaxed max-w-xl mx-auto">
              Uma vitrine digital simples para encontrar produtores, mercadinhos, quitandas e pequenos negócios das comunidades perto de você.
            </p>
          </div>
        </div>
      </section>

      <div class="max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8">

        <!-- O que é -->
        <section class="py-20 text-center">
          <h2 class="text-xs font-black text-[#01A66F] uppercase tracking-[0.2em] mb-4">Sobre o projeto</h2>
          <h3 class="text-2xl md:text-3xl font-black text-gray-900 leading-tight mb-8">
            Uma vitrine para o pequeno negócio local.
          </h3>
          <p class="text-gray-500 font-medium text-base md:text-lg leading-relaxed mb-5">
            O Quitanda.com nasceu para dar mais visibilidade aos pequenos negócios das comunidades de Teresina —
            hortas comunitárias, cozinheiras, artesãos, mercadinhos e quitandas de bairro que muitas vezes não têm onde se divulgar.
          </p>
          <p class="text-gray-500 font-medium text-base md:text-lg leading-relaxed mb-5">
            Grandes marketplaces e supermercados concentram toda a propaganda, e muita gente nem sabe que tem um comércio
            local ou uma comunidade produtiva pertinho de casa. A ideia é simples: dar a esses pequenos negócios uma
            vitrine digital, do jeito que hoje só as grandes empresas costumam ter.
          </p>
          <p class="text-gray-500 font-medium text-base md:text-lg leading-relaxed">
            Cada comunidade ganha sua própria vitrine digital, e cada vendedor mostra o que vende
            direto para quem está por perto, sem intermediários e sem complicação.
          </p>
        </section>

        <!-- Como funciona -->
        <section class="pb-20">
          <div class="text-center mb-12">
            <h2 class="text-xs font-black text-[#01A66F] uppercase tracking-[0.2em] mb-4">Como funciona</h2>
            <h3 class="text-2xl md:text-3xl font-black text-gray-900 tracking-tight">Do pequeno negócio até você</h3>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div v-for="(step, index) in steps" :key="index" class="bg-gray-50 border border-gray-100 p-7 rounded-[2rem] text-center">
              <div class="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#01A66F] mb-6 border border-[#B2F5D1] mx-auto">
                <component :is="step.icon" :size="26" />
              </div>
              <h4 class="text-base font-black text-gray-900 mb-2">{{ step.title }}</h4>
              <p class="text-gray-500 font-medium text-sm leading-relaxed">{{ step.desc }}</p>
            </div>
          </div>
        </section>

        <!-- Quem fez esse projeto -->
        <section class="pb-20">
          <div class="bg-gray-50 border border-gray-100 rounded-[2.5rem] p-10 md:p-14 text-center">
            <div class="inline-flex items-center gap-2 text-[#01A66F] mb-4">
              <HeartHandshake :size="18" />
              <span class="text-xs font-black uppercase tracking-[0.2em]">Por trás do Quitanda</span>
            </div>
            <h3 class="text-2xl md:text-3xl font-black text-gray-900 tracking-tight mb-6">
              Um projeto de extensão do IFPI.
            </h3>
            <p class="text-gray-500 font-medium text-base leading-relaxed max-w-2xl mx-auto mb-10">
              O Quitanda.com é um projeto de extensão do IFPI Campus Teresina Central, orientado pelas professoras Mislene,
              Simone Magalhães, Liana e Ana Keuly, com a bolsista Ester e desenvolvido pelos alunos Silas e Renan. A plataforma
              ainda está em construção e crescendo aos poucos, comunidade por comunidade.
            </p>

            <div class="flex flex-wrap justify-center gap-8">
              <div v-for="pessoa in equipe" :key="pessoa.nome" class="flex flex-col items-center w-28">
                <div class="w-16 h-16 rounded-full overflow-hidden mb-3 shadow-sm">
                  <InitialsAvatar :name="pessoa.nome" text-class="text-lg" />
                </div>
                <p class="text-xs font-black text-gray-900 leading-tight">{{ pessoa.nome }}</p>
                <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-0.5">{{ pessoa.papel }}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- CTA final -->
        <section class="pb-24 text-center">
          <h3 class="text-xl md:text-2xl font-black text-gray-900 mb-6">Quer conhecer os produtores?</h3>
          <button
            @click="router.push('/vendedores')"
            class="bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-[#01A66F] transition-all hover:shadow-xl hover:-translate-y-1 inline-flex items-center gap-2"
          >
            Conhecer os empreendedores <ArrowRight :size="16" />
          </button>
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
