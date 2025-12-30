// Archived copy of ScrollManager.js
// Original: utils/ScrollManager.js
// Simple scroll helper to scroll to anchors or elements
export function scrollToTarget(selector, options = { behavior: 'smooth', block: 'start' }) {
  const el = document.querySelector(selector)
  if (el) el.scrollIntoView(options)
}
