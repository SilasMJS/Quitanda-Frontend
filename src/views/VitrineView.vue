<script setup lang="ts">
import { getImageUrl } from '@/services/api';
import { reactive, ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { Search, ChevronRight, Sparkles } from 'lucide-vue-next';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import QProducerCard from '@/components/QProducerCard.vue';
import QProductCard from '@/components/QProductCard.vue';
import QActivityCard from '@/components/QActivityCard.vue';
import InitialsAvatar from '@/components/InitialsAvatar.vue';
import { comunidadeService } from '@/services/comunidades';
import { vendedorService } from '@/services/vendedores';
import { produtoService } from '@/services/produtos';
import { postagemService } from '@/services/postagens';
import { useCartStore } from '@/stores/cart';
import { useToastStore } from '@/stores/toast';

const router = useRouter();
const cartStore = useCartStore();
const toastStore = useToastStore();

const searchQuery = ref('');
const loading = ref(true);
const brokenImages = reactive<Record<string, boolean>>({});

const communities = ref<any[]>([]);
const flatProducts = ref<any[]>([]);
const sellers = ref<any[]>([]);
const posts = ref<any[]>([]);

const PREVIEW_LIMIT = 8;

onMounted(async () => {
  try {
    const [communitiesData, productsData, sellersData, postsData] = await Promise.all([
      comunidadeService.listarTodas(),
      produtoService.listarTodos(),
      vendedorService.listarTodos(),
      postagemService.listarTodas().catch(() => []),
    ]);

    communities.value = communitiesData;
    sellers.value = sellersData;
    posts.value = postsData;

    const flat: any[] = [];
    for (const item of productsData) {
      for (const pv of item.produtos_vendedores || []) {
        flat.push({
          produto_id: item.produto_id,
          nome: item.nome,
          produto_vendedor_id: pv.produto_vendedor_id,
          vendedor_id: pv.vendedor_id,
          vendedor_nome: pv.vendedor_nome,
          preco: pv.preco,
          imagem_url: pv.imagem_url,
        });
      }
    }
    flatProducts.value = flat;
  } catch (error) {
    console.error('Erro ao carregar a vitrine:', error);
  } finally {
    loading.value = false;
  }
});

const query = computed(() => searchQuery.value.trim().toLowerCase());

const filteredCommunities = computed(() => {
  const list = query.value
    ? communities.value.filter(c => c.nome.toLowerCase().includes(query.value))
    : communities.value;
  return list.slice(0, PREVIEW_LIMIT);
});

const filteredProducts = computed(() => {
  const list = query.value
    ? flatProducts.value.filter(p =>
        p.nome.toLowerCase().includes(query.value) || p.vendedor_nome.toLowerCase().includes(query.value)
      )
    : flatProducts.value;
  return list.slice(0, PREVIEW_LIMIT);
});

const filteredSellers = computed(() => {
  const list = query.value
    ? sellers.value.filter(s => s.nome_fantasia.toLowerCase().includes(query.value))
    : sellers.value;
  return list.slice(0, PREVIEW_LIMIT);
});

const filteredPosts = computed(() => {
  const list = query.value
    ? posts.value.filter(p =>
        p.legenda?.toLowerCase().includes(query.value) || p.usuario_nome?.toLowerCase().includes(query.value)
      )
    : posts.value;
  return list.slice(0, 4);
});

const formatPrice = (value: number) => {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
};

const formatDate = (value: string) => {
  return new Date(value).toLocaleDateString('pt-BR');
};

const handleAddToCart = (produto: any) => {
  cartStore.addItem({
    produto_id: produto.produto_id,
    produto_vendedor_id: produto.produto_vendedor_id,
    vendedor_id: produto.vendedor_id,
    nome: produto.nome,
    preco: produto.preco,
    imagem_url: produto.imagem_url,
    vendedor_nome: produto.vendedor_nome
  });
  toastStore.success(`${produto.nome} adicionado à sacola!`);
};

const goToCommunity = (id: string) => router.push(`/community/${id}`);
const goToProducer = (id: string) => router.push(`/producer/${id}`);
</script>

<template>
  <div class="min-h-screen bg-white flex flex-col font-sans">
    <Header />

    <section class="bg-[#F0FAF5] pt-16 pb-20 px-4 sm:px-6 lg:px-8 border-b border-[#E8F8F0] relative overflow-hidden">
      <div class="absolute inset-0 opacity-40" style="background-image: radial-gradient(#01A66F 1px, transparent 1px); background-size: 40px 40px;"></div>
      <div class="absolute top-0 right-0 w-80 h-80 bg-[#B2F5D1]/40 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
      <div class="absolute bottom-0 left-0 w-96 h-96 bg-[#40C993]/20 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4"></div>

      <div class="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 relative z-10">
        <div class="flex-1 text-center md:text-left">
          <div class="inline-flex items-center gap-2 bg-white text-[#01A66F] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-6 border border-[#B2F5D1] shadow-sm">
            <Sparkles :size="14" /> Vitrine
          </div>
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight mb-6 leading-[1.1]">
            Descubra tudo <br class="hidden md:block"/> que Teresina produz
          </h1>
          <p class="text-gray-600 font-medium text-base md:text-lg max-w-xl mx-auto md:mx-0">
            Comunidades, vendedores, produtos e novidades de todos os produtores locais, num lugar só.
          </p>
        </div>

        <div class="w-full md:w-[400px]">
          <div class="relative h-14 bg-white/90 backdrop-blur-sm rounded-[2rem] shadow-[0_10px_40px_rgba(1,166,111,0.1)] border border-white overflow-hidden flex items-center transition-all focus-within:ring-2 focus-within:ring-[#B2F5D1] focus-within:bg-white">
            <Search :size="20" class="absolute left-5 text-[#01A66F]" />
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Buscar produto, vendedor ou comunidade..."
              class="w-full h-full bg-transparent pl-14 pr-5 text-sm font-bold text-gray-900 focus:outline-none placeholder:font-medium placeholder:text-gray-400"
            >
          </div>
        </div>
      </div>
    </section>

    <main class="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 flex-1">

      <div v-if="loading" class="space-y-16">
        <div v-for="i in 4" :key="i" class="space-y-4">
          <div class="h-4 w-40 bg-gray-100 rounded animate-pulse"></div>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div v-for="j in 4" :key="j" class="aspect-square bg-gray-100 rounded-2xl animate-pulse"></div>
          </div>
        </div>
      </div>

      <template v-else>
        <!-- Comunidades -->
        <section v-if="filteredCommunities.length > 0" class="mb-16">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-xs font-black text-[#01A66F] uppercase tracking-[0.15em]">Comunidades</h2>
            <button @click="router.push('/comunidades')" class="text-xs font-bold text-gray-400 hover:text-[#01A66F] flex items-center gap-1 transition-colors">
              Ver todas <ChevronRight :size="14" />
            </button>
          </div>
          <div class="flex gap-6 overflow-x-auto no-scrollbar pb-2">
            <div
              v-for="comm in filteredCommunities" :key="comm.id"
              @click="goToCommunity(comm.id)"
              class="flex flex-col items-center cursor-pointer group shrink-0 w-24"
            >
              <div class="w-16 h-16 rounded-full overflow-hidden mb-2 border-2 border-transparent group-hover:border-[#01A66F] transition-colors">
                <img
                  v-if="comm.imagem_url && !brokenImages[comm.id]"
                  :src="getImageUrl(comm.imagem_url)"
                  @error="brokenImages[comm.id] = true"
                  class="w-full h-full object-cover"
                />
                <InitialsAvatar v-else :name="comm.nome" text-class="text-lg" />
              </div>
              <span class="text-[10px] font-bold text-gray-700 text-center leading-tight line-clamp-2">{{ comm.nome }}</span>
            </div>
          </div>
        </section>

        <!-- Produtos recentes -->
        <section v-if="filteredProducts.length > 0" class="mb-16">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-xs font-black text-[#0288D1] uppercase tracking-[0.15em]">Produtos recentes</h2>
            <button @click="router.push('/produtos')" class="text-xs font-bold text-gray-400 hover:text-[#0288D1] flex items-center gap-1 transition-colors">
              Ver todos <ChevronRight :size="14" />
            </button>
          </div>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
            <QProductCard
              v-for="p in filteredProducts" :key="p.produto_vendedor_id"
              :name="p.nome"
              :producer="p.vendedor_nome"
              :price="formatPrice(p.preco)"
              :image="getImageUrl(p.imagem_url)"
              @add="handleAddToCart(p)"
            />
          </div>
        </section>

        <!-- Vendedores -->
        <section v-if="filteredSellers.length > 0" class="mb-16">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-xs font-black text-[#2E7D32] uppercase tracking-[0.15em]">Vendedores</h2>
            <button @click="router.push('/vendedores')" class="text-xs font-bold text-gray-400 hover:text-[#2E7D32] flex items-center gap-1 transition-colors">
              Ver todos <ChevronRight :size="14" />
            </button>
          </div>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
            <QProducerCard
              v-for="seller in filteredSellers" :key="seller.id"
              :name="seller.nome_fantasia"
              :image="getImageUrl(seller.imagem_url)"
              @click="goToProducer(seller.id)"
            />
          </div>
        </section>

        <!-- Atividades recentes -->
        <section v-if="filteredPosts.length > 0" class="mb-16">
          <h2 class="text-xs font-black text-[#993556] uppercase tracking-[0.15em] mb-6">Atividades recentes</h2>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
            <QActivityCard
              v-for="post in filteredPosts" :key="post.id"
              :date="formatDate(post.criado_em)"
              :author="post.usuario_nome"
              :text="post.legenda"
              :image="getImageUrl(post.imagem_url)"
              :type="post.tipo_midia"
            />
          </div>
        </section>

        <div
          v-if="!filteredCommunities.length && !filteredProducts.length && !filteredSellers.length && !filteredPosts.length"
          class="text-center py-32 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200"
        >
          <span class="text-5xl mb-6 block">🔍</span>
          <p class="text-gray-400 font-bold text-xl uppercase tracking-widest">Nada encontrado por aqui</p>
        </div>
      </template>

    </main>

    <Footer />
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap');
:deep(h1), :deep(h2), span, p, button, input { font-family: 'Inter', sans-serif; }
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
