<script setup>
import { useI18n } from 'vue-i18n'
import { useResume } from '@/composables/useResume'

const { t } = useI18n()
const resume = useResume()
</script>

<template>
  <section
    id="about"
    class="section-padding"
  >
    <div class="container">
      <h2 class="section-title">
        {{ t('about.title') }}
      </h2>
      <div class="row">
        <div class="col-lg-7">
          <p
            v-for="(paragraph, i) in resume.summary"
            :key="i"
            class="summary"
          >
            {{ paragraph }}
          </p>
        </div>
        <div class="col-lg-5">
          <ul class="profile">
            <li><span class="label">{{ t('about.name') }}</span><span>{{ resume.contact.name }}</span></li>
            <li><span class="label">{{ t('about.jobTitle') }}</span><span>{{ resume.title }}</span></li>
            <li><span class="label">{{ t('about.target') }}</span><span>{{ resume.target }}</span></li>
            <li><span class="label">{{ t('about.years') }}</span><span>{{ resume.yearsOfExperience }}</span></li>
            <li><span class="label">{{ t('about.location') }}</span><span>{{ resume.location }}</span></li>
            <li>
              <span class="label">{{ t('about.email') }}</span>
              <a :href="`mailto:${resume.contact.email}`">{{ resume.contact.email }}</a>
            </li>
            <li>
              <span class="label">{{ t('about.linkedin') }}</span>
              <a
                :href="resume.contact.linkedin"
                target="_blank"
                rel="noopener"
              >linkedin.com/in/gordon-h-191758159</a>
            </li>
            <li>
              <span class="label">{{ t('about.github') }}</span>
              <a
                :href="resume.contact.github"
                target="_blank"
                rel="noopener"
              >github.com/gordon-hung</a>
            </li>
          </ul>
        </div>
      </div>

      <h3 class="sub-title">
        {{ t('about.highlights') }}
      </h3>
      <div class="highlights">
        <el-card
          v-for="item in resume.highlights"
          :key="item.title"
          shadow="hover"
        >
          <h4>{{ item.title }}</h4>
          <p>{{ item.text }}</p>
        </el-card>
      </div>
    </div>
  </section>
</template>

<style scoped>
.summary {
  font-size: 16px;
  line-height: 1.8;
  margin-bottom: 16px;
}
.profile li {
  display: flex;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid #eee;
  font-size: 15px;
}
.profile .label {
  min-width: 90px;
  flex-shrink: 0;
  font-weight: 700;
  color: #252525;
}
.sub-title {
  font-size: 26px;
  color: #252525;
  margin: 40px 0 20px;
}
.highlights {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}
.highlights h4 {
  font-size: 18px;
  color: var(--accent);
  margin-bottom: 8px;
}
.highlights p {
  font-size: 14px;
  line-height: 1.7;
}
</style>
