<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowDown } from '@element-plus/icons-vue'
import { SUPPORTED_LOCALES } from '@/i18n'

const props = defineProps({
  sections: { type: Array, required: true },
})

const { t, locale } = useI18n()

const navs = computed(() => props.sections.map((id) => ({ id, text: t(`menu.${id}`) })))
const currentLabel = computed(() => SUPPORTED_LOCALES.find((l) => l.code === locale.value)?.label)

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  history.replaceState(null, '', `#${id}`)
}
</script>

<template>
  <header class="site-header">
    <nav class="container site-nav">
      <a
        class="brand"
        href="#home"
        @click.prevent="scrollTo('home')"
      >Gordon Hung</a>
      <el-menu
        class="nav-menu"
        mode="horizontal"
        :ellipsis="false"
        default-active="home"
        @select="scrollTo"
      >
        <el-menu-item
          v-for="nav in navs"
          :key="nav.id"
          :index="nav.id"
        >
          {{ nav.text }}
        </el-menu-item>
      </el-menu>
      <el-dropdown
        trigger="click"
        @command="(code) => (locale = code)"
      >
        <el-button
          text
          class="lang-button"
          :aria-label="t('language')"
        >
          {{ currentLabel }}<el-icon class="el-icon--right">
            <ArrowDown />
          </el-icon>
        </el-button>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item
              v-for="l in SUPPORTED_LOCALES"
              :key="l.code"
              :command="l.code"
              :disabled="l.code === locale"
            >
              {{ l.label }}
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </nav>
  </header>
</template>

<style scoped>
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: #fff;
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.06);
}
.site-nav {
  display: flex;
  align-items: center;
  gap: 16px;
  height: 60px;
}
.brand {
  font-size: 22px;
  font-weight: 700;
  color: #252525;
  white-space: nowrap;
}
.nav-menu {
  flex: 1;
  min-width: 0;
  justify-content: flex-end;
  border-bottom: none;
  overflow-x: auto;
  scrollbar-width: none;
  --el-menu-active-color: var(--accent);
  --el-menu-hover-text-color: var(--accent);
  --el-menu-item-height: 60px;
}
.nav-menu .el-menu-item {
  font-weight: 700;
  text-transform: uppercase;
}
@media (max-width: 767px) {
  .site-nav {
    gap: 4px;
  }
  .brand {
    display: none;
  }
  .nav-menu {
    justify-content: flex-start;
  }
  .nav-menu .el-menu-item {
    padding: 0 10px;
  }
}
.lang-button {
  font-weight: 700;
}
</style>
