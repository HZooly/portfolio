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
  lead: Boolean,
})
const { t } = useI18n()
</script>

<template>
  <li class="pull" :class="{ 'pull--lead': props.lead }">
    <figure class="pull__shot">
      <img
        :src="props.screenshot || props.image"
        :alt="props.alt"
        width="2000"
        height="1250"
        :loading="props.lead ? 'eager' : 'lazy'"
        :fetchpriority="props.lead ? 'high' : undefined"
      >
    </figure>
    <div class="pull__caption">
      <h3 class="pull__name">
        <slot name="name" />
      </h3>
      <p class="pull__meta">
        <NuxtLink target="_blank" :href="props.link" class="pull__domain">
          <slot name="linkText" />
        </NuxtLink>
        <span class="pull__kind">{{ props.personal ? t('personal') : t('client') }}</span>
      </p>
      <NuxtLink v-if="props.lead" target="_blank" :href="props.link" class="btn pull__visit">
        {{ t('see-project') }}
      </NuxtLink>
    </div>
  </li>
</template>
