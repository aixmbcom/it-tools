<script setup lang="ts">
import { useHead } from '@vueuse/head';
import { guides } from './guides.data';
useHead({ title: 'Guides - Kix Dev Tools', meta: [{ name: 'description', content: 'Practical developer guides: fix invalid JSON, check JWT expiry, solve Base64 errors, schedule cron jobs and fix chmod permissions. Free, in your browser.' }] });
</script>
<template>
  <div class="guides">
    <h1>Guides</h1>
    <p class="intro">Short, practical write-ups for the errors developers actually hit — each one paired with a free tool that runs in your browser.</p>
    <article v-for="g in guides" :key="g.slug" class="card">
      <h2><RouterLink :to="`/guides/${g.slug}`">{{ g.title }}</RouterLink></h2>
      <p>{{ g.description }}</p>
      <p class="meta">Published {{ g.date }} · Tool: <RouterLink :to="g.toolPath">{{ g.toolName }}</RouterLink></p>
    </article>
  </div>
</template>
<style scoped>
.guides{max-width:820px;margin:0 auto;padding:24px 16px}
.intro{opacity:.8;line-height:1.7}
.card{border:1px solid rgba(128,128,128,.25);border-radius:14px;padding:18px 20px;margin:16px 0}
.card h2{margin:0 0 8px;font-size:20px;line-height:1.35}
.meta{opacity:.65;font-size:13px}
</style>
