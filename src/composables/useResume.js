import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import resume from '@/data/resume.js'

// Returns the resume content for the active locale.
export function useResume() {
  const { locale } = useI18n()
  return computed(() => resume[locale.value] ?? resume['zh-TW'])
}
