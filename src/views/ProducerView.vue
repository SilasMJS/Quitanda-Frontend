<script setup lang="ts">
import { getImageUrl } from '@/services/api';


import { reactive, ref, onMounted, computed } from 'vue';


import InitialsAvatar from '@/components/InitialsAvatar.vue';


import { useRoute, useRouter } from 'vue-router';


import { MapPin, Plus, Clock, ShoppingCart, Store, ChevronLeft } from 'lucide-vue-next';


import Header from '@/components/Header.vue';


import Footer from '@/components/Footer.vue';


import QSectionTitle from '@/components/QSectionTitle.vue';


import QActivityCard from '@/components/QActivityCard.vue';


import QRatingStars from '@/components/QRatingStars.vue';


import { vendedorService } from '@/services/vendedores';


import { postagemService } from '@/services/postagens';


import { comunidadeService } from '@/services/comunidades';


import { useCartStore } from '@/stores/cart';


import { useToastStore } from '@/stores/toast';





const route = useRoute();


const router = useRouter();


const cartStore = useCartStore();
const toastStore = useToastStore();


const seller = ref<any>(null);
const avatarBroken = ref(false);
const brokenProductImages = reactive<Record<string, boolean>>({});


const activities = ref<any[]>([]);


const loading = ref(true);


const activeCategory = ref('Todos');





const handleAddToCart = (product: any) => {


  cartStore.addItem({


    produto_id: product.produto_id,


    produto_vendedor_id: product.produto_vendedor_id,


    nome: product.produto_nome,


    vendedor_id: seller.value.id,


    preco: product.preco,


    imagem_url: product.imagem_url,


    quantidade: 1


  });


  toastStore.success(`${product.produto_nome} adicionado à sacola!`);


};





onMounted(async () => {


  const id = route.params.id as string;


  try {


    const [sellerData, postsData] = await Promise.all([


      vendedorService.getPorId(id),


      postagemService.listarTodas()


    ]);


    


    if (sellerData.comunidade_id) {


      try {


        const com = await comunidadeService.getPorId(sellerData.comunidade_id);


        sellerData.comunidade_nome = com.nome;


      } catch(e) {


        console.error('Erro ao buscar comunidade', e);


      }


    }


    


    seller.value = sellerData;


    


    activities.value = postsData.filter((p: any) => 


      p.usuario_id === sellerData.usuario_id


    );


  } catch (error) {


    console.error('Erro ao carregar vendedor:', error);


  } finally {


    loading.value = false;


  }


});





const categories = computed(() => {


  if (!seller.value?.produtos_vendedores) return ['Todos'];


  const cats = new Set<string>(seller.value.produtos_vendedores.map((p: any) => p.status === 'DISPONIVEL' ? 'Disponíveis' : 'Esgotados'));


  return ['Todos', ...Array.from(cats)];


});





const filteredProducts = computed(() => {


  if (!seller.value?.produtos_vendedores) return [];


  if (activeCategory.value === 'Todos') return seller.value.produtos_vendedores;


  if (activeCategory.value === 'Disponíveis') return seller.value.produtos_vendedores.filter((p: any) => p.status === 'DISPONIVEL');


  return seller.value.produtos_vendedores.filter((p: any) => p.status !== 'DISPONIVEL');


});





const formatPrice = (value: number) => {


  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);


};





const getDiaSemana = (dia: number) => {


  const dias = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];


  return dias[dia] || 'Dia';


};





const sellerInitials = computed(() => {


  if (!seller.value?.nome_fantasia) return 'Q';


  const parts = seller.value.nome_fantasia.split(' ').filter(Boolean);


  if (parts.length >= 2) {


    return (parts[0][0] + parts[1][0]).toUpperCase();


  }


  return parts[0].substring(0, 2).toUpperCase();


});


</script>





<template>


  <div class="min-h-screen bg-white flex flex-col font-sans">


    <Header />





    <main class="w-full flex-1 pb-20">


      <div v-if="loading" class="flex justify-center items-center h-[60vh]">


        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-[#01A66F]"></div>


      </div>





      <template v-else-if="seller">


        


        <!-- Hero Banner Overlapping -->


        <section class="relative">


          <div class="h-[250px] md:h-[350px] w-full relative overflow-hidden bg-[#F0FAF5]">


            <!-- Padrão pontilhado sutil -->


            <div class="absolute inset-0 opacity-40" style="background-image: radial-gradient(#01A66F 2px, transparent 2px); background-size: 30px 30px;"></div>


            


            <!-- Círculos luminosos animados -->


            <div class="absolute w-[600px] h-[600px] bg-[#B2F5D1]/60 rounded-full blur-[100px] -top-32 -left-20 animate-pulse" style="animation-duration: 6s;"></div>


            <div class="absolute w-[500px] h-[500px] bg-[#40C993]/20 rounded-full blur-[80px] top-20 -right-20 animate-pulse" style="animation-duration: 8s; animation-direction: alternate;"></div>


            <div class="absolute w-[700px] h-[700px] bg-[#01A66F]/10 rounded-full blur-[120px] -bottom-40 left-40 animate-pulse" style="animation-duration: 10s;"></div>





            <!-- Degradê suave para escurecer MUITO pouco a parte inferior onde fica a foto -->


            <div class="absolute inset-0 bg-gradient-to-t from-[#01A66F]/10 to-transparent"></div>


          </div>





          <!-- Seller Info Card (Floating) -->


          <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative -mt-24 md:-mt-32 z-10 mb-16">


            <div class="bg-[#F4FBF7] rounded-[3rem] p-8 md:p-12 shadow-[0_20px_50px_rgba(1,166,111,0.1)] border border-[#E8F8F0] flex flex-col md:flex-row items-center md:items-start gap-8">


              


              <div class="w-32 h-32 md:w-40 md:h-40 rounded-full border-[6px] border-[#F4FBF7] shadow-xl overflow-hidden shrink-0 -mt-20 md:-mt-24 bg-[#E8F8F0] flex items-center justify-center">


                <img
                  v-if="seller.imagem_url && !avatarBroken"
                  :src="getImageUrl(seller.imagem_url)"
                  @error="avatarBroken = true"
                  class="w-full h-full object-cover"
                />


                <span v-else class="text-4xl md:text-5xl font-black text-[#01A66F]">{{ sellerInitials }}</span>


              </div>


              


              <div class="flex-1 text-center md:text-left">


                <div class="inline-flex items-center gap-2 bg-[#E8F8F0] text-[#01A66F] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-4 border border-[#B2F5D1]">


                  <MapPin :size="14" />


                  Atende em {{ seller.comunidade_nome || 'Local' }}


                </div>


                <h1 class="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-2">{{ seller.nome_fantasia }}</h1>


                <div class="flex items-center justify-center md:justify-start mb-6">


                  <QRatingStars :rating="seller.media_avaliacoes || 4.5" :count="seller.total_avaliacoes || 12" />


                </div>


                <p class="text-gray-600 font-medium leading-relaxed max-w-2xl text-sm md:text-base">


                  {{ seller.descricao || 'Este produtor ainda não adicionou uma descrição, mas garante produtos frescos e de qualidade para sua mesa.' }}


                </p>


                


                <div v-if="seller.horarios_funcionamento?.length > 0" class="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-6">


                  <div class="flex items-center gap-2 text-[#01A66F] font-bold text-xs uppercase tracking-widest mr-2">


                    <Clock :size="16" /> Horários


                  </div>


                  <span v-for="h in seller.horarios_funcionamento.slice(0, 3)" :key="h.id" class="bg-white border border-[#E8F8F0] shadow-sm px-4 py-2 rounded-2xl text-xs font-bold text-gray-700">


                    {{ getDiaSemana(h.dia_semana) }}: {{ h.todo_tempo ? '24h' : h.hora_inicio + ' às ' + h.hora_fim }}


                  </span>


                </div>


              </div>





            </div>


          </div>


        </section>





        <!-- Main Content Wrapper -->


        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">


          


          <!-- Categorias e Produtos -->


          <section class="mb-24">


            <div class="flex items-center justify-between mb-8">


              <h2 class="text-2xl md:text-3xl font-black text-gray-900">Catálogo</h2>


              


              <!-- Filtros (Pills) -->


              <div class="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">


                <button 


                  v-for="cat in categories" 


                  :key="cat"


                  @click="activeCategory = cat"


                  :class="[


                    'px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap border',


                    activeCategory === cat 


                      ? 'bg-[#01A66F] text-white border-[#01A66F] shadow-lg shadow-[#01A66F]/20' 


                      : 'bg-white text-gray-400 border-gray-200 hover:border-[#01A66F] hover:text-[#01A66F]'


                  ]"


                >


                  {{ cat }}


                </button>


              </div>


            </div>





            <!-- Grid de Produtos -->


            <div v-if="filteredProducts.length === 0" class="text-center py-20 bg-gray-50 rounded-[3rem] border border-dashed border-gray-200">


              <ShoppingCart :size="48" class="mx-auto text-gray-300 mb-4" />


              <p class="text-gray-400 font-bold uppercase tracking-widest">Nenhum produto disponível</p>


            </div>


            


            <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">


              <div 


                v-for="product in filteredProducts" 


                :key="product.produto_vendedor_id"


                class="bg-white rounded-[2rem] p-4 pr-6 flex items-center gap-5 shadow-sm border border-gray-100 hover:shadow-xl hover:border-[#01A66F]/30 transition-all group"


              >


                <div class="w-24 h-24 md:w-28 md:h-28 bg-gray-50 rounded-[1.5rem] overflow-hidden shrink-0 relative">


                  <img
                    v-if="product.imagem_url && !brokenProductImages[product.produto_vendedor_id]"
                    :src="getImageUrl(product.imagem_url)"
                    :alt="product.produto_nome"
                    @error="brokenProductImages[product.produto_vendedor_id] = true"
                    class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <InitialsAvatar v-else :name="product.produto_nome" text-class="text-xl" />


                  <div class="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors"></div>


                </div>


                


                <div class="flex-1 min-w-0 py-2">


                  <p class="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{{ product.tipo_unidade }}</p>


                  <h4 class="font-black text-gray-900 text-lg md:text-xl truncate mb-1">{{ product.produto_nome }}</h4>


                  <p class="font-black text-[#01A66F] text-xl md:text-2xl mt-2">{{ formatPrice(product.preco) }}</p>


                </div>


                


                <button 


                  @click="handleAddToCart(product)"


                  :disabled="product.status !== 'DISPONIVEL'"


                  :class="[


                    'w-14 h-14 rounded-2xl flex items-center justify-center transition-all shrink-0',


                    product.status === 'DISPONIVEL'


                      ? 'bg-gray-900 text-white hover:bg-[#01A66F] hover:shadow-lg hover:shadow-[#01A66F]/30 active:scale-95' 


                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'


                  ]"


                >


                  <Plus v-if="product.status === 'DISPONIVEL'" :size="24" />


                  <span v-else class="text-[9px] font-black uppercase">Esg.</span>


                </button>


              </div>


            </div>


          </section>





          <!-- Postagens / Atividades -->


          <section class="mb-12">


            <div class="flex items-center gap-3 mb-8">


               <h2 class="text-2xl md:text-3xl font-black text-gray-900">Vida no Campo</h2>


               <div class="h-1 flex-1 bg-gray-100 rounded-full ml-4"></div>


            </div>


            


            <div v-if="activities.length === 0" class="text-center py-16 bg-gray-50 rounded-[3rem] border border-dashed border-gray-200">


               <p class="text-gray-400 font-bold uppercase tracking-widest">Nenhuma atualização recente</p>


            </div>


            <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-8">


              <QActivityCard 


                v-for="act in activities" 


                :key="act.id" 


                :date="new Date(act.criado_em).toLocaleDateString('pt-BR')"


                :author="act.usuario_nome"


                :text="act.legenda"


                :image="getImageUrl(act.imagem_url)"


                :type="act.tipo_midia"


              />


            </div>


          </section>





        </div>


      </template>





      <div v-else class="text-center py-32">


         <h2 class="text-3xl font-black text-gray-900 mb-4">Produtor não encontrado</h2>


         <p class="text-gray-500 font-medium mb-8">Parece que essa quitanda fechou ou mudou de endereço.</p>


         <button @click="router.push('/')" class="bg-[#01A66F] text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-[#008f5d] transition-colors shadow-xl">


           Voltar ao Início


         </button>


      </div>


    </main>





    <Footer />


  </div>


</template>





<style scoped>


@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap');





.scrollbar-hide::-webkit-scrollbar {


  display: none;


}


.scrollbar-hide {


  -ms-overflow-style: none;


  scrollbar-width: none;


}


:deep(h1), :deep(h2), :deep(h3), span, p, button, a {


  font-family: 'Inter', sans-serif;


}


</style>





