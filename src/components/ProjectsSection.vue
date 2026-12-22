<script setup>
import { useI18n } from 'vue-i18n'
import { useResume } from '@/composables/useResume'

const { t } = useI18n()
const resume = useResume()
</script>

<template>
  <section
    id="projects"
    class="section-padding section-alt"
  >
    <div class="container">
      <h2 class="section-title">
        {{ t('menu.projects') }}
      </h2>
      <p class="intro">
        {{ t('projects.subtitle') }}
      </p>
      <div class="projects">
        <el-card
          v-for="project in resume.projects"
          :key="project.key"
          shadow="hover"
          class="project"
        >
          <h4>{{ project.title }}</h4>
          <a
            class="repo"
            :href="project.url"
            target="_blank"
            rel="noopener"
          ><i class="fa fa-github" /> {{ project.name }}</a>
          <p>{{ project.description }}</p>
          <div class="tags">
            <el-tag
              v-for="tag in project.tags"
              :key="tag"
              size="small"
              type="info"
            >
              {{ tag }}
            </el-tag>
          </div>
        </el-card>
      </div>
      <p class="more">
        <a
          :href="`${resume.contact.github}?tab=repositories&q=ghlearning`"
          target="_blank"
          rel="noopener"
        >{{ t('projects.viewAll') }} →</a>
      </p>
    </div>
  </section>
</template>

<style scoped>
.intro {
  text-align: center;
  font-size: 15px;
  margin: -24px 0 32px;
}
.projects {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
}
.project h4 {
  font-size: 18px;
  color: #252525;
  margin-bottom: 4px;
}
.repo {
  display: inline-block;
  font-size: 13px;
  color: var(--accent);
  margin-bottom: 10px;
  word-break: break-all;
}
.project p {
  font-size: 14px;
  line-height: 1.7;
  margin-bottom: 12px;
}
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.more {
  text-align: center;
  margin-top: 28px;
  font-size: 16px;
}
.more a {
  color: var(--accent);
  font-weight: 700;
}
</style>
