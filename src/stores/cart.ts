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
  vendedor_nome?: string;
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([]);

  // Numero de produtos distintos na sacola, nao a soma das quantidades -
  // aumentar a quantidade de um item que ja esta la nao deve inflar esse numero.
  const totalItems = computed(() => items.value.length);
  
  const totalPrice = computed(() => items.value.reduce((acc, item) => acc + (item.preco * item.quantidade), 0));

  const addItem = (product: any) => {
    // Busca os dados de identificação única (vínculo entre produto e vendedor)
    const pvId = product.produto_vendedor_id || product.id || product.produto_id;
    const vId = product.vendedor_id || product.produtos_vendedores?.[0]?.vendedor_id;
    const pId = product.produto_id || product.id;

    if (!pvId) {
      console.warn('Tentativa de adicionar produto sem ID de estoque:', product);
    }

    const item: CartItem = {
      produto_id: pId,
      vendedor_id: vId,
      produto_vendedor_id: pvId,
      nome: product.nome || product.produto_nome || product.name,
      preco: product.preco || product.produtos_vendedores?.[0]?.preco || 0,
      quantidade: 1,
      imagem_url: product.imagem_url || product.image || product.produtos_vendedores?.[0]?.imagem_url,
      vendedor_nome: product.vendedor_nome || product.producer || "Quitanda Local"
    };

    // A chave de unicidade na sacola deve ser o produto_vendedor_id
    const existingItem = items.value.find(i => i.produto_vendedor_id === item.produto_vendedor_id);
    
    if (existingItem) {
      existingItem.quantidade++;
    } else {
      items.value.push(item);
    }
  };

  const removeItem = (produto_vendedor_id: string) => {
    const index = items.value.findIndex(i => i.produto_vendedor_id === produto_vendedor_id);
    if (index > -1) {
      if (items.value[index].quantidade > 1) {
        items.value[index].quantidade--;
      } else {
        items.value.splice(index, 1);
      }
    }
  };

  const getQuantity = (produto_vendedor_id: string) => {
    return items.value.find(i => i.produto_vendedor_id === produto_vendedor_id)?.quantidade || 0;
  };

  // Define a quantidade exata de um produto (usado quando a pessoa digita
  // um numero direto no card, em vez de clicar em + repetidas vezes).
  const setQuantity = (product: any, quantidade: number) => {
    const pvId = product.produto_vendedor_id || product.id || product.produto_id;
    const existingItem = items.value.find(i => i.produto_vendedor_id === pvId);

    if (quantidade <= 0) {
      if (existingItem) {
        items.value = items.value.filter(i => i.produto_vendedor_id !== pvId);
      }
      return;
    }

    if (existingItem) {
      existingItem.quantidade = quantidade;
    } else {
      addItem(product);
      const created = items.value.find(i => i.produto_vendedor_id === pvId);
      if (created) created.quantidade = quantidade;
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
    getQuantity,
    setQuantity,
    clearCart
  };
});
