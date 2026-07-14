import { onMounted } from 'vue'

/**
 * Animation d'entrée hero :
 * - [data-nav]         : fondu nav, délai 200ms
 * - [data-intro-title] : blur + translateY + opacity
 * - [data-intro]       : translateY + opacity, stagger à partir de 260ms
 * - [data-hero-fade]   : opacity seul, stagger à partir de 600ms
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
    const ease = 'cubic-bezier(0.16, 1, 0.3, 1)'

    const nav   = document.querySelector('[data-nav]')
    const title = root.querySelector('[data-intro-title]')
    const els   = [...root.querySelectorAll('[data-intro]')]
    const fades = [...root.querySelectorAll('[data-hero-fade]')]

    if (nav) {
      nav.style.opacity   = '0'
      nav.style.transition = 'opacity 0.9s ease'
    }
    if (title) {
      title.style.opacity    = '0'
      title.style.transform  = 'translateY(26px)'
      title.style.filter     = 'blur(10px)'
      title.style.transition = `opacity 1s ${ease}, transform 1.1s ${ease}, filter 1s ${ease}`
    }
    els.forEach((el) => {
      el.style.opacity    = '0'
      el.style.transform  = 'translateY(18px)'
      el.style.transition = `opacity 0.9s ${ease}, transform 0.9s ${ease}`
    })
    fades.forEach((el) => {
      el.style.opacity    = '0'
      el.style.transition = 'opacity 1.1s ease'
    })

    requestAnimationFrame(() => {
      setTimeout(() => {
        if (nav) setTimeout(() => { nav.style.opacity = '1' }, 200)
        if (title) {
          title.style.opacity   = '1'
          title.style.transform = 'none'
          title.style.filter    = 'blur(0)'
        }
        els.forEach((el, i) => {
          setTimeout(() => {
            el.style.opacity   = '1'
            el.style.transform = 'none'
          }, 260 + i * step)
        })
        fades.forEach((el, i) => {
          setTimeout(() => { el.style.opacity = '1' }, 600 + i * step)
        })
      }, base)
    })
  })
}
