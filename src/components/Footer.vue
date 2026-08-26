<script setup lang="ts">
import { Instagram, Facebook, Twitter, Mail, MapPin, ArrowRight } from 'lucide-vue-next';
</script>

<template>
  <footer class="bg-gray-900 pt-16 pb-8 md:pt-20 md:pb-12 mt-auto font-sans relative overflow-hidden">
    <!-- Decoração de fundo sutil -->
    <div class="absolute top-0 right-0 w-[500px] h-[500px] bg-[#01A66F]/10 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/2 pointer-events-none"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      
      <!-- Top Section -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
        
        <!-- Brand & Description -->
        <div class="lg:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
          <router-link to="/" class="flex items-center hover:opacity-90 transition-opacity mb-6">
            <img src="@/assets/logo.svg" alt="Logo" class="w-10 h-10 mr-[-6px] translate-y-[2px]" />
            <span class="text-3xl font-black text-[#01A66F] tracking-tight">uitanda.com</span>
          </router-link>
          <p class="text-gray-400 font-medium text-sm leading-relaxed max-w-xs mb-8">
            Conectando você diretamente aos produtores locais. Alimentos frescos, de qualidade e com respeito à comunidade.
          </p>
          
          <div class="flex items-center gap-4">
            <a href="#" class="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#01A66F] hover:text-white transition-colors">
              <Instagram :size="18" />
            </a>
            <a href="#" class="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#01A66F] hover:text-white transition-colors">
              <Facebook :size="18" />
            </a>
            <a href="#" class="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#01A66F] hover:text-white transition-colors">
              <Twitter :size="18" />
            </a>
          </div>
        </div>

        <!-- Navegação Rápida -->
        <div class="lg:col-span-2 lg:col-start-6 flex flex-col items-center md:items-start text-center md:text-left">
          <h4 class="text-white font-black uppercase tracking-widest text-xs mb-6">Explore</h4>
          <ul class="flex flex-col items-center md:items-start gap-4">
            <li><router-link to="/quem-somos" class="text-gray-400 hover:text-white font-medium text-sm transition-colors">Quem Somos</router-link></li>
            <li><router-link to="/vitrine" class="text-gray-400 hover:text-white font-medium text-sm transition-colors">Vitrine</router-link></li>
            <li><router-link to="/vendedores" class="text-gray-400 hover:text-white font-medium text-sm transition-colors">Vendedores</router-link></li>
            <li><router-link to="/produtos" class="text-gray-400 hover:text-white font-medium text-sm transition-colors">Produtos</router-link></li>
            <li><router-link to="/comunidades" class="text-gray-400 hover:text-white font-medium text-sm transition-colors">Comunidades</router-link></li>
            <li><router-link to="/map" class="text-gray-400 hover:text-white font-medium text-sm transition-colors">Mapa Interativo</router-link></li>
            <li><router-link to="/cart" class="text-gray-400 hover:text-white font-medium text-sm transition-colors">Minha Sacola</router-link></li>
          </ul>
        </div>

        <!-- Contato -->
        <div class="lg:col-span-2 flex flex-col items-center md:items-start text-center md:text-left">
          <h4 class="text-white font-black uppercase tracking-widest text-xs mb-6">Contato</h4>
          <ul class="flex flex-col items-center md:items-start gap-4">
            <li class="flex items-center md:items-start gap-3 text-gray-400 hover:text-white font-medium text-sm transition-colors group cursor-pointer">
              <Mail :size="16" class="mt-0.5 group-hover:text-[#01A66F]" />
              ola@quitanda.com
            </li>
            <li class="flex items-center md:items-start gap-3 text-gray-400 hover:text-white font-medium text-sm transition-colors group cursor-pointer">
              <MapPin :size="16" class="mt-0.5 group-hover:text-[#01A66F]" />
              Feira do Produtor,<br>Dirceu, Teresina - PI
            </li>
          </ul>
        </div>

        <!-- Newsletter -->
        <div class="lg:col-span-3 flex flex-col items-center md:items-start text-center md:text-left">
          <h4 class="text-white font-black uppercase tracking-widest text-xs mb-6">Novidades frescas</h4>
          <p class="text-gray-400 font-medium text-sm mb-4">Receba ofertas da semana e conheça novos produtores.</p>
          <div class="relative h-12 w-full max-w-sm mx-auto md:mx-0">
             <input
               type="email"
               placeholder="Seu melhor e-mail"
               class="w-full h-full bg-white/5 border border-white/10 rounded-xl pl-4 pr-12 text-sm text-white focus:outline-none focus:border-[#01A66F] focus:bg-white/10 transition-all placeholder:text-gray-600"
             >
             <button class="absolute right-1 top-1 bottom-1 w-10 bg-[#01A66F] rounded-lg flex items-center justify-center text-white hover:bg-[#008f5d] transition-colors">
               <ArrowRight :size="16" />
             </button>
          </div>
        </div>

      </div>

      <!-- Bottom Line -->
      <div class="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p class="text-gray-500 font-medium text-xs">
          &copy; {{ new Date().getFullYear() }} Quitanda.com. Todos os direitos reservados.
        </p>
        <div class="flex items-center gap-6 text-gray-500 font-medium text-xs">
          <a href="#" class="hover:text-white transition-colors">Termos de Uso</a>
          <a href="#" class="hover:text-white transition-colors">Privacidade</a>
        </div>
      </div>
      
    </div>
  </footer>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap');
:deep(h1), :deep(h2), :deep(h3), :deep(h4), span, p, a, input, button {
  font-family: 'Inter', sans-serif;
}
</style>
