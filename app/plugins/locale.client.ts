const KEY = 'locale'

interface LocaleSwitcher {
  locale: Ref<string>
  localeCodes: Ref<string[]>
  setLocale: (locale: string) => Promise<void>
}

export default defineNuxtPlugin((nuxtApp) => {
  const i18n = nuxtApp.$i18n as LocaleSwitcher
  const available = i18n.localeCodes.value

  onNuxtReady(async () => {
    const saved = localStorage.getItem(KEY)
    const browser = navigator.languages
      .map(l => l.slice(0, 2).toLowerCase())
      .find(l => available.includes(l))
    const wanted = saved && available.includes(saved)
      ? saved
      : browser

    if (wanted && wanted !== i18n.locale.value)
      await i18n.setLocale(wanted)

    watch(i18n.locale, l => localStorage.setItem(KEY, l))
  })
})
