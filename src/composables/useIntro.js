import { onMounted } from 'vue'

/**
 * Animation d'entrée en cascade pour les éléments [data-intro]
 * (et un titre optionnel [data-intro-title] avec effet blur).
 *
 * @param {import('vue').Ref<HTMLElement|null>} rootRef
 * @param {{ base?: number, step?: number }} [opts]
 */
export function useIntro(rootRef, opts = {}) {
  const base = opts.base ?? 120
  const step = opts.step ?? 130

  onMounted(() => {
    const root = rootRef.value
    if (!root) return

    const title = root.querySelector('[data-intro-title]')
    const els = [...root.querySelectorAll('[data-intro]')]

    if (title) {
      title.style.opacity = '0'
      title.style.transform = 'translateY(26px)'
      title.style.filter = 'blur(10px)'
      title.style.transition =
        'opacity 1s var(--ease), transform 1.1s var(--ease), filter 1s var(--ease)'
    }
    els.forEach((el) => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(18px)'
      el.style.transition = 'opacity 0.9s var(--ease), transform 0.9s var(--ease)'
    })

    requestAnimationFrame(() => {
      setTimeout(() => {
        if (title) {
          title.style.opacity = '1'
          title.style.transform = 'none'
          title.style.filter = 'blur(0)'
        }
        els.forEach((el, i) => {
          setTimeout(() => {
            el.style.opacity = '1'
            el.style.transform = 'none'
          }, base + i * step)
        })
      }, 60)
    })
  })
}
