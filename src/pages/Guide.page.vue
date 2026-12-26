<script setup lang="ts">
import { useHead } from '@vueuse/head';
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { guides } from './guides.data';
const route = useRoute();
const guide = computed(() => guides.find(g => g.slug === route.params.slug));
useHead(computed(() => guide.value
  ? { title: `${guide.value.title} | Kix Dev Tools`, meta: [{ name: 'description', content: guide.value.description }] }
  : { title: 'Guide not found - Kix Dev Tools' }));
</script>
<template>
  <div v-if="guide" class="guide">
    <p class="crumb"><RouterLink to="/guides">Guides</RouterLink> / {{ guide.toolName }}</p>
    <h1>{{ guide.title }}</h1>
    <p class="meta">Published {{ guide.date }} · Updated {{ guide.date }}</p>
    <!-- eslint-disable-next-line vue/no-v-html -->
    <div class="body" v-html="guide.body" />
    <p class="tool-cta">Try it now: <RouterLink :to="guide.toolPath">{{ guide.toolName }}</RouterLink> — free, no sign-up, runs in your browser.</p>
    <p><RouterLink to="/guides">← All guides</RouterLink></p>
  </div>
  <div v-else class="guide"><h1>Guide not found</h1><p><RouterLink to="/guides">← All guides</RouterLink></p></div>
</template>
<style scoped>
.guide{max-width:760px;margin:0 auto;padding:24px 16px;line-height:1.75}
.guide h1{line-height:1.3}
.meta,.crumb{opacity:.65;font-size:13px}
.body :deep(h2){margin-top:1.6em;line-height:1.35}
.body :deep(pre){overflow-x:auto;padding:12px;border-radius:10px;background:rgba(128,128,128,.12)}
.tool-cta{border:1px solid rgba(128,128,128,.25);border-radius:12px;padding:14px 16px;margin-top:28px}
</style>
