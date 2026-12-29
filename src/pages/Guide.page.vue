<script setup lang="ts">
import { useHead } from '@vueuse/head';
import { computed, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';
import { guides } from './guides.data';

const route = useRoute();
const router = useRouter();
const { locale } = useI18n();
const guide = computed(() => guides.find(g => g.slug === route.params.slug));
const isZh = computed(() => guide.value?.lang === 'zh');
const pair = computed(() => guide.value?.pairSlug
  ? guides.find(g => g.slug === guide.value?.pairSlug)
  : undefined);

// Language switch on an article: English/Chinese go to the paired translation;
// any other UI language has no translation, so go back to the home page in
// that language instead of leaving the English article up as a stand-in.
// Only react to switches after mount, so a direct link always opens as-is.
watch(locale, (next, prev) => {
  if (!guide.value || next === prev || next === (guide.value.lang ?? 'en')) {
    return;
  }
  if ((next === 'en' || next === 'zh') && pair.value) {
    router.push(`/guides/${pair.value.slug}`);
  }
  else {
    router.push('/');
  }
});

useHead(computed(() => guide.value
  ? { title: `${guide.value.title} | Kix Dev Tools`, meta: [{ name: 'description', content: guide.value.description }] }
  : { title: 'Guide not found - Kix Dev Tools' }));
</script>
<template>
  <div v-if="guide" class="guide">
    <p class="crumb">
      <RouterLink to="/guides">{{ isZh ? '文章指南' : 'Guides' }}</RouterLink> / {{ guide.toolName }}
      <span v-if="pair" class="lang-switch">
        ·
        <RouterLink v-if="isZh" :to="`/guides/${pair.slug}`" @click="locale = 'en'">English</RouterLink>
        <RouterLink v-else :to="`/guides/${pair.slug}`" @click="locale = 'zh'">中文版</RouterLink>
      </span>
    </p>
    <h1>{{ guide.title }}</h1>
    <p class="meta">{{ isZh ? '发布' : 'Published' }} {{ guide.date }} · {{ isZh ? '更新' : 'Updated' }} {{ guide.date }}</p>
    <!-- eslint-disable-next-line vue/no-v-html -->
    <div class="body" v-html="guide.body" />
    <p class="tool-cta">
      {{ isZh ? '现在试试：' : 'Try it now:' }}
      <RouterLink :to="guide.toolPath">{{ guide.toolName }}</RouterLink>
      {{ isZh ? '——免费、免注册，在浏览器里运行。' : '— free, no sign-up, runs in your browser.' }}
    </p>
    <p><RouterLink to="/guides">{{ isZh ? '← 全部文章' : '← All guides' }}</RouterLink></p>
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
