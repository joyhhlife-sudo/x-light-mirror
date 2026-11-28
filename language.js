const query = new URLSearchParams(location.search)
const language = query.get('lang') === 'zh-Hans' || (!query.has('lang') && navigator.language.startsWith('zh'))
  ? 'zh-Hans'
  : 'en'

document.documentElement.lang = language
document.title = document.querySelector('meta[name="title-' + language + '"]').content

document.addEventListener('DOMContentLoaded', () => {
  for (const link of document.querySelectorAll('a[data-page], a[data-switch]')) {
    const target = new URL(link.getAttribute('href'), location.href)
    target.searchParams.set('lang', link.hasAttribute('data-switch')
      ? (language === 'en' ? 'zh-Hans' : 'en')
      : language)
    link.href = target.href
  }
})
