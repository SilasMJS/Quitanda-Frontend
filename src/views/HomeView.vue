<script setup lang="ts">
import { useRouter } from 'vue-router';
import { ArrowRight, GraduationCap } from 'lucide-vue-next';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import hortasHero from '@/assets/imgs/hortas-comunitarias.jpg';

const router = useRouter();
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

      <!-- O que é -->
      <section class="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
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

      <!-- CTA: Quem Somos Nós -->
      <section class="pb-20 px-4 sm:px-6 lg:px-8 text-center">
        <h3 class="text-xl md:text-2xl font-black text-gray-900 mb-6">Quer saber quem está por trás do Quitanda?</h3>
        <button
          @click="router.push('/quem-somos')"
          class="bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-[#01A66F] transition-all hover:shadow-xl hover:-translate-y-1 inline-flex items-center gap-2"
        >
          Quem Somos Nós <ArrowRight :size="16" />
        </button>
      </section>

    </main>

    <Footer />
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap');
:deep(h1), :deep(h2), :deep(h3), span, p, button { font-family: 'Inter', sans-serif; }
</style>
