<script setup>
import { useI18n } from 'vue-i18n'
import { useResume } from '@/composables/useResume'

const { t } = useI18n()
const resume = useResume()
</script>

<template>
  <section
    id="certifications"
    class="section-padding section-alt"
  >
    <div class="container">
      <h2 class="section-title">
        {{ t('menu.certifications') }}
      </h2>
      <div class="certs">
        <el-card
          v-for="cert in resume.certifications"
          :key="cert.key"
          shadow="hover"
        >
          <h4><i class="fa fa-certificate" /> {{ cert.title }}</h4>
          <p v-if="cert.issuer">
            {{ cert.issuer }}
          </p>
        </el-card>
      </div>
    </div>
  </section>
</template>

<style scoped>
.certs {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
  max-width: 1100px;
  margin: 0 auto;
}
.certs h4 {
  font-size: 17px;
  color: #252525;
  line-height: 1.5;
  margin-bottom: 6px;
}
.certs h4 i {
  color: var(--accent);
  margin-right: 4px;
}
.certs p {
  font-size: 14px;
}
</style>
