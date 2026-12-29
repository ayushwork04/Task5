/**
 * Points the fixed header at the --ink-* theme variables. The two ends of the
 * bar can be set apart from the middle while differently coloured panels pass under it.
 */
export function setHeaderInk(name, start = name, end = name) {
  const { style } = document.documentElement
  style.setProperty('--header-ink', `var(--ink-${name})`)
  style.setProperty('--header-ink-start', `var(--ink-${start})`)
  style.setProperty('--header-ink-end', `var(--ink-${end})`)
}

/** Transitions can finish after a fast scroll has left their section; only the one under the header counts. */
export function isUnderHeader(section) {
  const { top, bottom } = section.getBoundingClientRect()
  return top <= 40 && bottom >= 40
}
