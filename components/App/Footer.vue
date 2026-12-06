<i18n lang="json">
  {
    "en": { "source": "Source code" },
    "fr": { "source": "Code source" }
  }
</i18n>

<script setup>
const { t } = useI18n()
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__row">
        <span>{{ new Date().getFullYear() }}, Hugo Torzuoli</span>
        <a href="https://github.com/hzooly/portfolio">{{ t('source') }}</a>
      </div>
    </div>
  </footer>
</template>
