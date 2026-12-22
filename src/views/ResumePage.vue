<script setup>
import { useI18n } from 'vue-i18n'
import { useResume } from '@/composables/useResume'
import SiteHeader from '@/components/SiteHeader.vue'
import HeroSection from '@/components/HeroSection.vue'
import AboutSection from '@/components/AboutSection.vue'
import SkillsSection from '@/components/SkillsSection.vue'
import ProjectsSection from '@/components/ProjectsSection.vue'
import TimelineSection from '@/components/TimelineSection.vue'
import CertificationsSection from '@/components/CertificationsSection.vue'
import SiteFooter from '@/components/SiteFooter.vue'

const { t } = useI18n()
const resume = useResume()

const sections = ['home', 'about', 'experience', 'skills', 'projects', 'education', 'certifications']
</script>

<template>
  <SiteHeader :sections="sections" />
  <main>
    <HeroSection />
    <AboutSection />
    <TimelineSection
      id="experience"
      :title="t('menu.experience')"
      :items="resume.experience"
      alt
    />
    <SkillsSection />
    <ProjectsSection />
    <TimelineSection
      id="education"
      :title="t('menu.education')"
      :items="resume.education"
    />
    <CertificationsSection />
  </main>
  <SiteFooter />
  <el-backtop
    :right="30"
    :bottom="30"
  />
</template>
