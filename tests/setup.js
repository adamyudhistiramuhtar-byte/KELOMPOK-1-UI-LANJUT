// Setup ringan untuk jsdom di Vitest (Vue Router scrollBehavior memanggil window.scrollTo)
if (typeof window !== 'undefined') {
  window.scrollTo = () => {}
}
