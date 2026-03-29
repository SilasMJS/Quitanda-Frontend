<script setup lang="ts">
interface Props {
  image: string;
  title?: string;
  subtitle?: string;
  height?: string;
  overlay?: boolean;
}

withDefaults(defineProps<Props>(), {
  height: 'h-[250px] md:h-[400px]',
  overlay: true
});
</script>

<template>
  <section 
    :class="['relative rounded-2xl md:rounded-3xl overflow-hidden shadow-lg mb-4', height]"
  >
    <img 
      :src="image" 
      :alt="title || 'Banner'" 
      class="w-full h-full object-cover"
    />
    <div 
      v-if="overlay && (title || subtitle)"
      class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col items-end justify-end md:items-center md:justify-center p-6 md:p-12"
    >
      <h1 v-if="title" class="text-white text-lg md:text-4xl font-bold text-center max-w-2xl leading-tight">
        {{ title }}
      </h1>
      <p v-if="subtitle" class="text-white/90 text-sm md:text-lg mt-2 text-center">
        {{ subtitle }}
      </p>
    </div>
  </section>
</template>
