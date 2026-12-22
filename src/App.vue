<script setup>
import { computed, watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import zhTw from 'element-plus/es/locale/lang/zh-tw'
import en from 'element-plus/es/locale/lang/en'

const { locale } = useI18n()
const elementLocale = computed(() => (locale.value === 'en' ? en : zhTw))

watchEffect(() => {
  document.documentElement.lang = locale.value
})
</script>

<template>
  <el-config-provider :locale="elementLocale">
    <router-view />
  </el-config-provider>
</template>
