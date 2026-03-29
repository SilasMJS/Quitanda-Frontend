<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import QInput from '@/components/QInput.vue';
import QButton from '@/components/QButton.vue';
import { Phone, Lock } from 'lucide-vue-next';

const router = useRouter();
const celular = ref('');
const senha = ref('');
const loading = ref(false);

const formatarCelular = (text: string) => {
  const cleaned = ('' + text).replace(/\D/g, '');
  const limited = cleaned.substring(0, 11);
  const match = limited.match(/^(\d{0,2})(\d{0,5})(\d{0,4})$/);
  
  if (match) {
    let formatted = '';
    if (match[1]) formatted += `(${match[1]}`;
    if (match[1].length === 2) formatted += ') ';
    if (match[2]) formatted += match[2];
    if (match[3]) formatted += `-${match[3]}`;
    return formatted;
  }
  return limited;
};

const onCelularInput = (e: any) => {
  celular.value = formatarCelular(e.target.value);
};

const handleLogin = () => {
  const celularLimpo = celular.value.replace(/\D/g, '');
  const CELULAR_CORRETO = '11999999999';
  const SENHA_CORRETA = 'admin123';

  loading.value = true;
  
  // Simulação de login
  setTimeout(() => {
    if (celularLimpo === CELULAR_CORRETO && senha.value === SENHA_CORRETA) {
      router.push('/home');
    } else {
      alert('Celular ou senha incorretos.');
    }
    loading.value = false;
  }, 1000);
};
</script>

<template>
  <div class="min-h-screen bg-white md:bg-gray-100 flex items-center justify-center p-4">
    <div class="w-full max-w-md bg-white md:rounded-3xl md:shadow-2xl overflow-hidden p-8 md:p-12">
      <!-- Cabeçalho -->
      <div class="flex flex-col items-center mb-10">
        <div class="w-32 h-32 mb-6 animate-fade-in">
          <img src="@/assets/logo.svg" alt="Quitanda.com Logo" class="w-full h-full object-contain" />
        </div>
        <h1 class="text-4xl font-extrabold text-[#2E7D32] tracking-tight">Quitanda.com</h1>
        <p class="text-gray-500 mt-2 font-medium">Produtos frescos na sua mesa</p>
      </div>

      <!-- Formulário -->
      <form @submit.prevent="handleLogin" class="space-y-2">
        <QInput
          label="Celular"
          type="tel"
          placeholder="(00) 00000-0000"
          v-model="celular"
          @input="onCelularInput"
          maxlength="15"
        >
          <template #icon>
            <Phone :size="20" class="text-gray-400 mr-3" />
          </template>
        </QInput>

        <QInput
          label="Senha"
          type="password"
          placeholder="••••••••"
          v-model="senha"
        >
          <template #icon>
            <Lock :size="20" class="text-gray-400 mr-3" />
          </template>
        </QInput>

        <div class="pt-4">
          <QButton type="submit" :loading="loading">
            Entrar na Minha Conta
          </QButton>
        </div>
      </form>

      <!-- Rodapé/Links Adicionais -->
      <div class="mt-8 text-center">
        <p class="text-gray-600 text-sm">
          Ainda não tem uma conta? 
          <a href="#" class="text-[#2E7D32] font-bold hover:underline">Crie sua conta agora</a>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes fade-in {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fade-in 0.6s ease-out;
}
</style>
