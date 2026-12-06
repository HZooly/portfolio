<i18n lang="json">
  {
    "en": {
      "headline": "Hugo Torzuoli, senior {word} engineer.",
      "introduction": "At {emphasis} since 2024, available for your frontend projects.",
      "see-work": "See the work",
      "contact": "Get in touch",
      "projects": "Live today",
      "experiences": "Five companies since 2017",
      "statement": "Careful web interfaces, from the design system all the way to production.",
      "copy": "Copy the address",
      "elsewhere": "Elsewhere",
      "work-with-me": "You want to work with me?",
      "email-copied": "Email copied",
      "title": "Frontend engineer",
      "description": "Hugo Torzuoli, senior frontend engineer at Directus, available for your frontend projects.",
      "project-alt": "Home page of"
    },
    "fr": {
      "headline": "Hugo Torzuoli, développeur {word} senior.",
      "introduction": "Chez {emphasis} depuis 2024, disponible pour vos projets frontend.",
      "see-work": "Voir les réalisations",
      "contact": "Me contacter",
      "projects": "En ligne aujourd’hui",
      "experiences": "Cinq entreprises depuis 2017",
      "statement": "Des interfaces web soignées, du design system jusqu’à la mise en production.",
      "copy": "Copier l’adresse",
      "elsewhere": "Ailleurs",
      "work-with-me": "Prêt à travailler avec moi ?",
      "email-copied": "Email copié",
      "title": "Développeur frontend",
      "description": "Hugo Torzuoli, développeur frontend senior chez Directus, disponible pour vos projets frontend.",
      "project-alt": "Page d’accueil de"
    }
  }
</i18n>

<script setup>
const { t, locale } = useI18n()
const { data: projects } = await useAsyncData('projects', () => {
  return queryCollection('projects').order('stem', 'ASC').all()
})
const { data: allExperiences } = await useAsyncData('experiences', () => {
  return queryCollection('experiences').order('stem', 'ASC').all()
})
const experiences = computed(() => (allExperiences.value || []).filter(e => e.stem.startsWith(`experiences/${locale.value}/`)))
// A description may name a link as {Text}; `links` maps that text to its URL.
function withLinks(text, links = {}) {
  return text.split(/\{([^}]+)\}/).map((part, i) => i % 2
    ? { text: part, href: links[part] }
    : { text: part })
}
const copied = ref(false)
async function copyToClipboard() {
  await navigator.clipboard.writeText('torzuoli.hugo@gmail.com')
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 2000)
}
const SITE = 'https://zooly.dev'
const profiles = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/hugotorzuoli/' },
  { name: 'Malt', href: 'https://www.malt.fr/profile/hugotorzuoli' },
  { name: 'GitHub', href: 'https://github.com/hzooly' },
  { name: 'StackOverflow', href: 'https://stackoverflow.com/users/4781975/zooly' },
]
const title = computed(() => `Hugo Torzuoli · ${t('title')}`)
const description = computed(() => t('description'))
useSeoMeta({
  title,
  description,
  ogType: 'profile',
  ogSiteName: 'Hugo Torzuoli',
  ogTitle: title,
  ogDescription: description,
  ogImage: `${SITE}/og.jpg`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'Hugo Torzuoli',
  twitterCard: 'summary_large_image',
})
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: computed(() => JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        'name': 'Hugo Torzuoli',
        'url': SITE,
        'jobTitle': t('title'),
        'worksFor': { '@type': 'Organization', 'name': 'Directus', 'url': 'https://directus.com' },
        'sameAs': profiles.map(p => p.href),
      })),
    },
  ],
})
</script>

<template>
  <article class="page">
    <section class="hero">
      <div class="hero__field grained">
        <div class="container">
          <i18n-t keypath="headline" tag="h1" class="hero__head">
            <template #word>
              <span class="misreg" data-text="frontend">frontend</span>
            </template>
          </i18n-t>
        </div>
      </div>
      <div class="container grid12 hero__foot">
        <i18n-t keypath="introduction" tag="p" class="lead hero__lead">
          <template #emphasis>
            <!-- eslint-disable-next-line vue/singleline-html-element-content-newline -- inline, so no space lands before the comma -->
            <NuxtLink target="_blank" href="https://directus.com">Directus</NuxtLink>
          </template>
        </i18n-t>
        <div class="hero__actions">
          <a href="#contact" class="btn btn--primary">{{ t('contact') }}</a>
          <a href="#projects" class="btn">{{ t('see-work') }}</a>
        </div>
      </div>
    </section>

    <section class="work" aria-labelledby="projects">
      <div class="container">
        <h2 id="projects">
          {{ t('projects') }}
        </h2>
        <ul role="list" class="work__list">
          <AppProjectCard
            v-for="(project, i) of projects"
            :key="project.id"
            :screenshot="project.screenshot"
            :link="project.website.link"
            :personal="project.personal"
            :lead="i === 0"
            :alt="`${t('project-alt')} ${project.name}`"
          >
            <template #name>
              {{ project.name }}
            </template>
            <template #linkText>
              {{ project.website.text }}
            </template>
          </AppProjectCard>
        </ul>
      </div>
    </section>

    <section class="statement-band">
      <div class="container grid12">
        <h2 class="statement">
          {{ t('statement') }}
        </h2>
      </div>
    </section>

    <section class="xps" aria-labelledby="experiences">
      <div class="container">
        <h2 id="experiences">
          {{ t('experiences') }}
        </h2>
        <ul role="list" class="xps__list">
          <AppExperienceCard v-for="experience of experiences" :key="experience.id" :website="experience.link">
            <template #name>
              {{ experience.name }}
            </template>
            <template #period>
              {{ experience.period }}
            </template>
            <template #role>
              {{ experience.role }}
            </template>
            <template #description>
              <!-- eslint-disable vue/singleline-html-element-content-newline -- inline, so no space lands before punctuation -->
              <template v-for="(part, n) of withLinks(experience.description, experience.links)" :key="n"><NuxtLink v-if="part.href" :href="part.href" target="_blank">{{ part.text }}</NuxtLink><template v-else>{{ part.text }}</template></template>
              <!-- eslint-enable vue/singleline-html-element-content-newline -->
            </template>
          </AppExperienceCard>
        </ul>
      </div>
    </section>

    <section id="contact" class="contact" aria-labelledby="contact-title">
      <div class="container grid12 contact__inner">
        <div class="contact__main">
          <h2 id="contact-title">
            {{ t('work-with-me') }}
          </h2>
          <div class="contact__sheet">
            <p class="contact__email">
              torzuoli.hugo<wbr>@gmail.com
            </p>
            <div class="contact__act">
              <button type="button" class="btn" @click="copyToClipboard">
                {{ t('copy') }}
              </button>
              <p class="contact__status" aria-live="polite">
                <span v-if="copied">{{ t('email-copied') }}</span>
              </p>
            </div>
          </div>
        </div>
        <div class="contact__aside">
          <h3 class="contact__elsewhere">
            {{ t('elsewhere') }}
          </h3>
          <ul role="list" class="contact__links">
            <li v-for="profile of profiles" :key="profile.name">
              <!-- rel="me" ties these profiles to this site as the same person. -->
              <NuxtLink target="_blank" rel="me noopener" :href="profile.href">
                {{ profile.name }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </section>
  </article>
</template>
