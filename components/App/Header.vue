<i18n lang="json">
  {
    "en": {
      "projects": "Work",
      "experiences": "Experience",
      "contact": "Get in touch",
      "home": "Hugo Torzuoli, home"
    },
    "fr": {
      "projects": "Réalisations",
      "experiences": "Expériences",
      "contact": "Me contacter",
      "home": "Hugo Torzuoli, accueil"
    }
  }
</i18n>

<script setup>
const { t, locale, setLocale, locales } = useI18n()

const availableLocales = computed(() => {
  return (locales.value).filter(i => i.code !== locale.value)
})
</script>

<template>
  <header class="nav">
    <div class="container nav__bar">
      <nuxt-link to="/" class="nav__mark" :aria-label="t('home')">
        Hugo Torzuoli
      </nuxt-link>
      <nav class="nav__links">
        <a href="#projects" class="nav__link nav__link--wide">{{ t('projects') }}</a>
        <a href="#experiences" class="nav__link nav__link--wide">{{ t('experiences') }}</a>
        <button
          v-for="l in availableLocales"
          :key="l.code"
          type="button"
          class="nav__link nav__lang"
          :lang="l.code"
          @click="setLocale(l.code)"
        >
          {{ l.display }}
        </button>
        <a href="#contact" class="btn btn--on-ink">{{ t('contact') }}</a>
      </nav>
    </div>
  </header>
</template>
