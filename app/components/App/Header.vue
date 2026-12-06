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
const { t, locale, locales } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()

const availableLocales = computed(() => {
  return (locales.value).filter(i => i.code !== locale.value)
})
</script>

<template>
  <header class="nav">
    <div class="container nav__bar">
      <nuxt-link :to="localePath('/')" class="nav__mark" :aria-label="t('home')">
        Hugo Torzuoli
      </nuxt-link>
      <nav class="nav__links">
        <a href="#projects" class="nav__link nav__link--wide">{{ t('projects') }}</a>
        <a href="#experiences" class="nav__link nav__link--wide">{{ t('experiences') }}</a>
        <NuxtLink
          v-for="l in availableLocales"
          :key="l.code"
          :to="switchLocalePath(l.code)"
          class="nav__link nav__lang"
          :lang="l.code"
          :hreflang="l.code"
        >
          {{ l.display }}
        </NuxtLink>
        <a href="#contact" class="btn nav__cta">{{ t('contact') }}</a>
      </nav>
    </div>
  </header>
</template>
