// Проста навігація між сторінками без бібліотек: змінюємо адресу й повідомляємо App
export function navigate(to) {
  window.history.pushState({}, '', to)
  window.dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo(0, 0)
}
