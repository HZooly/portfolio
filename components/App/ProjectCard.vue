<i18n lang="json">
  {
    "en": {
      "personal": "Side project",
      "client": "Client site",
      "see-project": "See project"
    },
    "fr": {
      "personal": "Projet perso",
      "client": "Site client",
      "see-project": "Voir le projet"
    }
  }
</i18n>

<script setup>
const props = defineProps({
  image: String,
  screenshot: String,
  link: String,
  alt: String,
  personal: Boolean,
  open: Boolean,
})
const { t } = useI18n()
</script>

<template>
  <li class="work__item">
    <details class="work__details" :open="props.open">
      <summary class="work__row">
        <span class="work__name"><slot name="name" /></span>
        <NuxtLink target="_blank" :href="props.link" class="work__domain">
          <slot name="linkText" />
        </NuxtLink>
        <span class="work__kind">{{ props.personal ? t('personal') : t('client') }}</span>
        <span class="work__toggle" aria-hidden="true" />
      </summary>
      <div class="work__case">
        <div class="crop work__frame">
          <figure class="work__shot" data-slot :data-alt="props.alt" data-kind="product">
            <img
              :src="props.screenshot || props.image"
              :alt="props.alt"
              width="2000"
              height="1250"
              loading="lazy"
            >
          </figure>
        </div>
        <NuxtLink target="_blank" :href="props.link" class="btn work__visit">
          {{ t('see-project') }}
        </NuxtLink>
      </div>
    </details>
  </li>
</template>
