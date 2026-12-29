<script setup lang="ts">
import { useHead } from '@vueuse/head';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { guides } from './guides.data';

const { locale } = useI18n();
// Guides exist in English and Chinese only. Other UI languages get an honest
// notice plus a way home, never the English list dressed up as their language.
const isZh = computed(() => locale.value === 'zh');
const hasGuides = computed(() => locale.value === 'en' || locale.value === 'zh');
const visibleGuides = computed(() =>
  hasGuides.value ? guides.filter(g => (g.lang ?? 'en') === locale.value) : [],
);
useHead(computed(() => isZh.value
  ? { title: '文章指南 - Kix Dev Tools', meta: [{ name: 'description', content: '实用的开发者指南：cron 每 5 分钟执行与任务不跑排查、chmod 755/644/777 权限区别。免费，在浏览器里使用。' }] }
  : { title: 'Guides - Kix Dev Tools', meta: [{ name: 'description', content: 'Practical developer guides: fix invalid JSON, check JWT expiry, solve Base64 errors, schedule cron jobs and fix chmod permissions. Free, in your browser.' }] }));
</script>
<template>
  <div class="guides">
    <h1>{{ isZh ? '文章指南' : 'Guides' }}</h1>
    <p class="intro">
      {{ isZh
        ? '针对开发者真正会踩的坑写的实操文章，最新在最前面，每篇都配一个在浏览器里运行的免费工具。'
        : 'Short, practical write-ups for the errors developers actually hit — newest first, each one paired with a free tool that runs in your browser.' }}
    </p>
    <template v-if="hasGuides">
      <article v-for="g in visibleGuides" :key="g.slug" class="card">
        <h2><RouterLink :to="`/guides/${g.slug}`">{{ g.title }}</RouterLink></h2>
        <p>{{ g.description }}</p>
        <p class="meta">
          {{ isZh ? '发布' : 'Published' }} {{ g.date }} · {{ isZh ? '工具' : 'Tool' }}:
          <RouterLink :to="g.toolPath">{{ g.toolName }}</RouterLink>
        </p>
      </article>
    </template>
    <div v-else class="card">
      <p>Guides are currently published in English and Chinese only.</p>
      <p><RouterLink to="/">← Kix Dev Tools</RouterLink></p>
    </div>
  </div>
</template>
<style scoped>
.guides{max-width:820px;margin:0 auto;padding:24px 16px}
.intro{opacity:.8;line-height:1.7}
.card{border:1px solid rgba(128,128,128,.25);border-radius:14px;padding:18px 20px;margin:16px 0}
.card h2{margin:0 0 8px;font-size:20px;line-height:1.35}
.meta{opacity:.65;font-size:13px}
</style>
