<script setup>
import { useI18n } from 'vue-i18n'
import { useResume } from '@/composables/useResume'

const { t } = useI18n()
const resume = useResume()
</script>

<template>
  <section
    id="skills"
    class="section-padding"
  >
    <div class="container">
      <h2 class="section-title">
        {{ t('menu.skills') }}
      </h2>
      <div class="skill-groups">
        <div
          v-for="group in resume.skillGroups"
          :key="group.key"
          class="skill-group"
        >
          <h4>{{ resume.skillGroupLabels[group.key] }}</h4>
          <div class="tags">
            <el-tag
              v-for="item in group.items"
              :key="item"
              effect="plain"
              round
            >
              {{ item }}
            </el-tag>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skill-groups {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px 32px;
}
.skill-group h4 {
  font-size: 17px;
  color: #252525;
  margin-bottom: 10px;
}
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
