<script setup lang="ts">
import { IconDragDrop, IconHeart } from '@tabler/icons-vue';
import { useHead } from '@vueuse/head';
import { computed } from 'vue';
import Draggable from 'vuedraggable';
import ColoredCard from '../components/ColoredCard.vue';
import ToolCard from '../components/ToolCard.vue';
import { useToolStore } from '@/tools/tools.store';
import { config } from '@/config';
import { guides } from './guides.data';

const toolStore = useToolStore();

useHead({ title: 'Free Developer Tools Online: JSON, Base64, JWT | Kix Dev Tools' });
const { t, locale } = useI18n();
// Homepage stays tool-first: only the 3 newest guides in the current
// language as a small list below all tools; full list lives on /guides/.
const latestGuides = computed(() => guides.filter(g => (g.lang ?? 'en') === (locale.value === 'zh' ? 'zh' : 'en')).slice(0, 3));

const favoriteTools = computed(() => toolStore.favoriteTools);

// Update favorite tools order when drag is finished
function onUpdateFavoriteTools() {
  toolStore.updateFavoriteTools(favoriteTools.value); // Update the store with the new order
}
</script>

<template>
  <div class="pt-50px">
    <section class="kix-hero">
      <h1>Developer tools, right in your browser</h1>
      <p>Format JSON, decode Base64 and JWTs, generate UUIDs and hashes, test regex and convert data — 86 free utilities that run locally on your device. Nothing you paste is uploaded, and no account is needed.</p>
    </section>
    <div class="grid-wrapper">
      <div class="grid grid-cols-1 gap-12px lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2 xl:grid-cols-4">
        <ColoredCard v-if="config.showBanner" :title="$t('home.follow.title')" :icon="IconHeart">
          {{ $t('home.follow.p1') }}
          <a
            href="https://kixconvert.com/"
            rel="noopener"
            target="_blank"
            :aria-label="$t('home.follow.convertLabel')"
          >KixConvert</a>
          {{ $t('home.follow.p2') }}
          <a
            href="https://aixmb.com/"
            rel="noopener"
            target="_blank"
            :aria-label="$t('home.follow.blogLabel')"
          >AI星码</a>.
          {{ $t('home.follow.thankYou') }}
          <n-icon :component="IconHeart" />
        </ColoredCard>
      </div>

      <transition name="height">
        <div v-if="toolStore.favoriteTools.length > 0">
          <h3 class="mb-5px mt-25px text-neutral-400 font-500">
            {{ $t('home.categories.favoriteTools') }}
            <c-tooltip :tooltip="$t('home.categories.favoritesDndToolTip')">
              <n-icon :component="IconDragDrop" size="18" />
            </c-tooltip>
          </h3>
          <Draggable
            :list="favoriteTools"
            class="grid grid-cols-1 gap-12px lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2 xl:grid-cols-4"
            ghost-class="ghost-favorites-draggable"
            item-key="name"
            @end="onUpdateFavoriteTools"
          >
            <template #item="{ element: tool }">
              <ToolCard :tool="tool" />
            </template>
          </Draggable>
        </div>
      </transition>

      <div v-if="toolStore.newTools.length > 0">
        <h3 class="mb-5px mt-25px text-neutral-400 font-500">
          {{ t('home.categories.newestTools') }}
        </h3>
        <div class="grid grid-cols-1 gap-12px lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2 xl:grid-cols-4">
          <ToolCard v-for="tool in toolStore.newTools" :key="tool.name" :tool="tool" />
        </div>
      </div>

      <h3 class="mb-5px mt-25px text-neutral-400 font-500">
        {{ $t('home.categories.allTools') }}
      </h3>
      <div class="grid grid-cols-1 gap-12px lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2 xl:grid-cols-4">
        <ToolCard v-for="tool in toolStore.tools" :key="tool.name" :tool="tool" />
      </div>

      <div class="guides-strip">
        <div class="guides-strip-head">
          <h3>{{ locale === 'zh' ? '最新指南' : 'Latest guides' }}</h3>
          <RouterLink to="/guides">{{ locale === 'zh' ? '全部文章 →' : 'All guides →' }}</RouterLink>
        </div>
        <ul>
          <li v-for="g in latestGuides" :key="g.slug">
            <RouterLink :to="`/guides/${g.slug}`">{{ g.title }}</RouterLink>
            <span>{{ g.date }}</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.guides-strip{margin-top:36px;border-top:1px solid rgba(128,128,128,.25);padding-top:16px}.guides-strip-head{display:flex;justify-content:space-between;align-items:center;gap:12px}.guides-strip h3{margin:0;font-size:16px}.guides-strip ul{list-style:none;margin:10px 0 0;padding:0}.guides-strip li{display:flex;justify-content:space-between;gap:16px;padding:7px 0;font-size:14px}.guides-strip li span{opacity:.55;font-size:12px;white-space:nowrap}
.kix-hero{max-width:820px;margin:0 auto 28px;padding:28px;border-radius:18px;background:linear-gradient(135deg,#0f766e,#134e4a);color:#ecfdf5}
.kix-hero h1{font-size:32px;line-height:1.2;margin:0 0 10px}
.kix-hero p{margin:0;line-height:1.7;color:#ccfbf1}
@media(max-width:640px){.guides-strip{margin-top:36px;border-top:1px solid rgba(128,128,128,.25);padding-top:16px}.guides-strip-head{display:flex;justify-content:space-between;align-items:center;gap:12px}.guides-strip h3{margin:0;font-size:16px}.guides-strip ul{list-style:none;margin:10px 0 0;padding:0}.guides-strip li{display:flex;justify-content:space-between;gap:16px;padding:7px 0;font-size:14px}.guides-strip li span{opacity:.55;font-size:12px;white-space:nowrap}
.kix-hero{padding:20px}.kix-hero h1{font-size:24px}}
.height-enter-active,
.height-leave-active {
  transition: all 0.5s ease-in-out;
  overflow: hidden;
  max-height: 500px;
}

.height-enter-from,
.height-leave-to {
  max-height: 42px;
  overflow: hidden;
  opacity: 0;
  margin-bottom: 0;
}

.ghost-favorites-draggable {
  opacity: 0.4;
  background-color: #ccc;
  border: 2px dashed #666;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
  transform: scale(1.1);
  animation: ghost-favorites-draggable-animation 0.2s ease-out;
}

@keyframes ghost-favorites-draggable-animation {
  0% {
    opacity: 0;
    transform: scale(0.9);
  }
  100% {
    opacity: 0.4;
    transform: scale(1.0);
  }
}
</style>
