<script setup>
import { useI18n } from 'vue-i18n'
import { useResume } from '@/composables/useResume'

const { t } = useI18n()
const resume = useResume()
</script>

<template>
  <section
    id="home"
    class="hero-area-bg hero"
  >
    <div class="overlay" />
    <div class="container contents">
      <h5 class="script-font greeting">
        {{ t('hero.greeting') }}
      </h5>
      <h1 class="head-title">
        {{ resume.contact.name }}
      </h1>
      <p class="headline">
        {{ resume.headline }}
      </p>
      <div class="hero-links">
        <a
          :href="resume.contact.github"
          target="_blank"
          rel="noopener"
        ><i class="fa fa-github" /> GitHub</a>
        <a
          :href="resume.contact.linkedin"
          target="_blank"
          rel="noopener"
        ><i class="fa fa-linkedin" /> LinkedIn</a>
        <a :href="`mailto:${resume.contact.email}`"><i class="fa fa-envelope" /> {{ resume.contact.email }}</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  color: #fff;
  overflow: hidden;
  text-align: center;
}
.overlay {
  position: absolute;
  inset: 0;
  background: #0c0808;
  opacity: 0.6;
}
.contents {
  position: relative;
  padding: 170px 15px 110px;
}
.greeting {
  font-size: 44px;
  color: #fff;
}
.head-title {
  color: #fff;
  font-size: clamp(40px, 9vw, 80px);
  letter-spacing: 8px;
  text-transform: uppercase;
  font-weight: 700;
  margin: 10px 0 20px;
}
.headline {
  font-size: clamp(18px, 3vw, 26px);
  line-height: 1.4;
  color: #fff;
}
.hero-links {
  margin-top: 30px;
  display: flex;
  flex-wrap: wrap;
  gap: 14px 28px;
  justify-content: center;
}
.hero-links a {
  color: #fff;
  font-size: 17px;
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 4px;
  padding: 6px 16px;
}
.hero-links a:hover {
  background: var(--accent);
  border-color: var(--accent);
}
</style>
