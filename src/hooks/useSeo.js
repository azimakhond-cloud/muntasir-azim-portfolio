import { useEffect } from 'react'
import { useLang } from '../context/LanguageContext'
import { site } from '../data/portfolioData'

function setMeta(selector, attr, value, create) {
  let el = document.head.querySelector(selector)
  if (!el && create) {
    el = document.createElement(create.tag)
    Object.entries(create.attrs).forEach(([k, v]) => el.setAttribute(k, v))
    document.head.appendChild(el)
  }
  if (el) el.setAttribute(attr, value)
}

/** Updates title and meta tags for the current page and language. */
export function useSeo(key, path) {
  const { t } = useLang()
  const seo = t.seo[key]

  useEffect(() => {
    document.title = seo.title
    const abs = (p) => (site.url ? `${site.url}${p}` : p)
    const url = abs(path)
    const image = abs(site.ogImage)

    setMeta('meta[name="description"]', 'content', seo.description, { tag: 'meta', attrs: { name: 'description' } })
    setMeta('meta[property="og:title"]', 'content', seo.title, { tag: 'meta', attrs: { property: 'og:title' } })
    setMeta('meta[property="og:description"]', 'content', seo.description, { tag: 'meta', attrs: { property: 'og:description' } })
    setMeta('meta[property="og:image"]', 'content', image, { tag: 'meta', attrs: { property: 'og:image' } })
    setMeta('meta[name="twitter:title"]', 'content', seo.title, { tag: 'meta', attrs: { name: 'twitter:title' } })
    setMeta('meta[name="twitter:description"]', 'content', seo.description, { tag: 'meta', attrs: { name: 'twitter:description' } })
    setMeta('meta[name="twitter:image"]', 'content', image, { tag: 'meta', attrs: { name: 'twitter:image' } })

    // Canonical and og:url only when a real domain is configured.
    if (site.url) {
      setMeta('link[rel="canonical"]', 'href', url, { tag: 'link', attrs: { rel: 'canonical' } })
      setMeta('meta[property="og:url"]', 'content', url, { tag: 'meta', attrs: { property: 'og:url' } })
    }
  }, [seo, path])
}
