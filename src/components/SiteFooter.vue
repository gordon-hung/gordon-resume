<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer-area">
    <div class="container footer-text">
      <p>
        © {{ year }} Gordon Hung ·
        <a
          href="https://uideck.com"
          target="_blank"
          rel="noopener"
        >{{ t('footer.template') }}</a>
      </p>
    </div>
  </footer>
</template>

<style scoped>
.footer-text {
  text-align: center;
  padding: 24px 15px;
}
.footer-text p {
  margin: 0;
}
</style>
