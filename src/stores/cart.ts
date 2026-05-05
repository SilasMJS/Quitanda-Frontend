import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export interface CartItem {
  produto_id: string;
  vendedor_id: string;
  produto_vendedor_id: string;
  nome: string;
  preco: number;
  quantidade: number;
  imagem_url: string;
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([]);

  const totalItems = computed(() => items.value.reduce((acc, item) => acc + item.quantidade, 0));
  
  const totalPrice = computed(() => items.value.reduce((acc, item) => acc + (item.preco * item.quantidade), 0));

  const addItem = (product: any) => {
    // Busca os dados do produto_vendedor (relação no banco)
    const pvId = product.produto_vendedor_id || product.produtos_vendedores?.[0]?.id;
    const vId = product.vendedor_id || product.produtos_vendedores?.[0]?.vendedor_id;

    const item: CartItem = {
      produto_id: product.produto_id || product.id,
      vendedor_id: vId,
      produto_vendedor_id: pvId,
      nome: product.nome,
      preco: product.preco || product.produtos_vendedores?.[0]?.preco || 0,
      quantidade: 1,
      imagem_url: product.imagem_url || product.produtos_vendedores?.[0]?.imagem_url
    };

    const existingItem = items.value.find(i => i.produto_vendedor_id === item.produto_vendedor_id);
    
    if (existingItem) {
      existingItem.quantidade++;
    } else {
      items.value.push(item);
    }
  };

  const removeItem = (produto_id: string, vendedor_id: string) => {
    const index = items.value.findIndex(i => i.produto_id === produto_id && i.vendedor_id === vendedor_id);
    if (index > -1) {
      if (items.value[index].quantidade > 1) {
        items.value[index].quantidade--;
      } else {
        items.value.splice(index, 1);
      }
    }
  };

  const clearCart = () => {
    items.value = [];
  };

  return {
    items,
    totalItems,
    totalPrice,
    addItem,
    removeItem,
    clearCart
  };
}, {
  persist: true // Se você tiver o plugin de persistência habilitado, senão ignorar
});
