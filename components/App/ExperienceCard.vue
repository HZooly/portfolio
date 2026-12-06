<script setup>
// `theme` is still accepted so the content files keep working; the redesign no longer paints each employer in its own colours.
defineProps({
  theme: String,
  website: String,
})
</script>

<template>
  <li class="xp">
    <span class="xp__period num"><slot name="period" /></span>
    <div class="xp__who">
      <h3 class="xp__name">
        <NuxtLink :href="website" target="_blank">
          <slot name="name" />
        </NuxtLink>
      </h3>
      <p class="xp__role">
        <slot name="role" />
      </p>
    </div>
    <p class="xp__what">
      <slot name="description" />
    </p>
  </li>
</template>
