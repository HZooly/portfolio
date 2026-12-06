<template>
  <div>
    <a class="skip" href="#main">{{ $t('skip') }}</a>
    <AppHeader />
    <main id="main">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
