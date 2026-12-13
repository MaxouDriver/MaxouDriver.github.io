/**
 * Les descriptions de projets acceptent un peu de HTML (saisi dans la console Firebase).
 * On ne conserve qu'une liste blanche de balises, sans attributs sauf `href` (http/https/mailto).
 */
const ALLOWED = new Set(['BR', 'B', 'STRONG', 'I', 'EM', 'U', 'P', 'UL', 'OL', 'LI', 'A', 'CODE'])

export function sanitizeHtml(html: string): string {
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html')
  const root = doc.body.firstElementChild
  if (!root) return ''

  const walk = (node: Element) => {
    for (const child of Array.from(node.children)) {
      walk(child)
      if (!ALLOWED.has(child.tagName)) {
        child.replaceWith(...Array.from(child.childNodes))
        continue
      }
      const href = child.getAttribute('href')
      for (const attr of Array.from(child.attributes)) child.removeAttribute(attr.name)
      if (child.tagName === 'A' && href && /^(https?:|mailto:)/i.test(href)) {
        child.setAttribute('href', href)
        child.setAttribute('target', '_blank')
        child.setAttribute('rel', 'noopener noreferrer')
      }
    }
  }
  walk(root)
  return root.innerHTML
}
