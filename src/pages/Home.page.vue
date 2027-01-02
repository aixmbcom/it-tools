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
const { t } = useI18n();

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
        Guides
      </h3>
      <div class="grid grid-cols-1 gap-12px md:grid-cols-3">
        <div v-for="g in guides" :key="g.slug" class="guide-card">
          <RouterLink :to="`/guides/${g.slug}`">{{ g.title }}</RouterLink>
          <p>{{ g.description }}</p>
          <span>{{ g.date }}</span>
        </div>
      </div>
      <p class="mt-10px"><RouterLink to="/guides">All guides →</RouterLink></p>

      <h3 class="mb-5px mt-25px text-neutral-400 font-500">
        {{ $t('home.categories.allTools') }}
      </h3>
      <div class="grid grid-cols-1 gap-12px lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-2 xl:grid-cols-4">
        <ToolCard v-for="tool in toolStore.tools" :key="tool.name" :tool="tool" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.guide-card{border:1px solid rgba(128,128,128,.25);border-radius:14px;padding:16px}.guide-card p{opacity:.75;line-height:1.6;font-size:14px}.guide-card span{opacity:.55;font-size:12px}
.kix-hero{max-width:820px;margin:0 auto 28px;padding:28px;border-radius:18px;background:linear-gradient(135deg,#0f766e,#134e4a);color:#ecfdf5}
.kix-hero h1{font-size:32px;line-height:1.2;margin:0 0 10px}
.kix-hero p{margin:0;line-height:1.7;color:#ccfbf1}
@media(max-width:640px){.guide-card{border:1px solid rgba(128,128,128,.25);border-radius:14px;padding:16px}.guide-card p{opacity:.75;line-height:1.6;font-size:14px}.guide-card span{opacity:.55;font-size:12px}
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
