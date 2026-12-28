<script setup lang="ts">
import { useHead } from '@vueuse/head';
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { legalPages } from './legal.data';

const route = useRoute();
const page = computed(() => legalPages.find(p => p.slug === route.meta.legalSlug));
useHead(computed(() => page.value
  ? { title: page.value.title, meta: [{ name: 'description', content: page.value.description }] }
  : { title: 'Kix Dev Tools' }));
</script>

<template>
  <div v-if="page" class="legal">
    <h1>{{ page.title.replace(' - Kix Dev Tools', '') }}</h1>
    <!-- eslint-disable-next-line vue/no-v-html -->
    <div class="body" v-html="page.body" />
  </div>
</template>

<style scoped>
.legal{max-width:760px;margin:0 auto;padding:24px 16px;line-height:1.75}
.legal h1{line-height:1.3}
.body :deep(h2){margin-top:1.6em;line-height:1.35}
</style>
