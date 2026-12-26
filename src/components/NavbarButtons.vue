<script setup lang="ts">
import { IconLayoutGrid, IconBook, IconInfoCircle, IconMoon, IconSun } from '@tabler/icons-vue';
import { useStyleStore } from '@/stores/style.store';

const styleStore = useStyleStore();
const { isDarkTheme } = toRefs(styleStore);
</script>

<template>
  <c-tooltip :tooltip="$t('home.nav.moreTools')" position="bottom">
    <c-button
      circle
      variant="text"
      href="https://aixmb.cn/"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="$t('home.nav.moreToolsLabel')"
    >
      <n-icon size="25" :component="IconLayoutGrid" />
    </c-button>
  </c-tooltip>


  <c-tooltip tooltip="Guides" position="bottom">
    <c-button circle variant="text" to="/guides" aria-label="Guides">
      <n-icon size="25" :component="IconBook" />
    </c-button>
  </c-tooltip>
  <c-tooltip :tooltip="$t('home.nav.about')" position="bottom">
    <c-button circle variant="text" to="/about" :aria-label="$t('home.nav.aboutLabel')">
      <n-icon size="25" :component="IconInfoCircle" />
    </c-button>
  </c-tooltip>
  <c-tooltip :tooltip="isDarkTheme ? $t('home.nav.lightMode') : $t('home.nav.darkMode')" position="bottom">
    <c-button circle variant="text" :aria-label="$t('home.nav.mode')" @click="() => styleStore.toggleDark()">
      <n-icon v-if="isDarkTheme" size="25" :component="IconSun" />
      <n-icon v-else size="25" :component="IconMoon" />
    </c-button>
  </c-tooltip>
</template>

<style lang="less" scoped>
.n-button {
  &:not(:last-child) {
    margin-right: 5px;
  }
}
</style>
