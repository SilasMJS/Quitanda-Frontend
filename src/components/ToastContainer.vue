<script setup lang="ts">
import { CheckCircle2, XCircle, Info, X } from 'lucide-vue-next';
import { useToastStore } from '@/stores/toast';

const toastStore = useToastStore();

const styles: Record<string, { bg: string; border: string; text: string; icon: string }> = {
  success: { bg: 'bg-[#E8F8F0]', border: 'border-[#B2F5D1]', text: 'text-[#01A66F]', icon: 'text-[#01A66F]' },
  error: { bg: 'bg-[#FDECEC]', border: 'border-[#F5B5B5]', text: 'text-[#D32F2F]', icon: 'text-[#D32F2F]' },
  info: { bg: 'bg-[#E8F1FD]', border: 'border-[#B5D3F5]', text: 'text-[#1976D2]', icon: 'text-[#1976D2]' },
};
</script>

<template>
  <div class="fixed top-4 right-4 left-4 md:left-auto z-[9999] flex flex-col gap-2 items-center md:items-end pointer-events-none">
    <TransitionGroup name="toast">
      <div
        v-for="toast in toastStore.toasts"
        :key="toast.id"
        :class="[
          'pointer-events-auto w-full md:w-auto md:min-w-[320px] md:max-w-md rounded-2xl border shadow-lg px-4 py-3 flex items-start gap-3 font-sans',
          styles[toast.type].bg,
          styles[toast.type].border,
        ]"
      >
        <CheckCircle2 v-if="toast.type === 'success'" :size="20" :class="[styles[toast.type].icon, 'shrink-0 mt-0.5']" />
        <XCircle v-else-if="toast.type === 'error'" :size="20" :class="[styles[toast.type].icon, 'shrink-0 mt-0.5']" />
        <Info v-else :size="20" :class="[styles[toast.type].icon, 'shrink-0 mt-0.5']" />

        <p :class="['flex-1 text-sm font-bold leading-snug', styles[toast.type].text]">{{ toast.message }}</p>

        <button
          @click="toastStore.remove(toast.id)"
          :class="['shrink-0 hover:opacity-60 transition-opacity', styles[toast.type].icon]"
        >
          <X :size="16" />
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.25s ease;
}
.toast-enter-from {
  opacity: 0;
  transform: translateY(-12px) scale(0.97);
}
.toast-leave-to {
  opacity: 0;
  transform: translateX(24px) scale(0.97);
}
.toast-leave-active {
  position: absolute;
}
</style>
