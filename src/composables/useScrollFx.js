import { onMounted, onBeforeUnmount } from 'vue'

/**
 * Barre de progression de scroll + parallaxe légère.
 * - [data-progress]  : largeur pilotée par la progression de scroll.
 * - [data-parallax]  : translation verticale = scrollY * facteur.
 *
 * @param {import('vue').Ref<HTMLElement|null>} rootRef
 */
export function useScrollFx(rootRef) {
  let onScroll = null
  let ticking = false

  onMounted(() => {
    const scope = rootRef?.value ?? document
    const progress = document.querySelector('[data-progress]')
    const parallaxEls = [...scope.querySelectorAll('[data-parallax]')]

    onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        if (progress) {
          const max = document.documentElement.scrollHeight - window.innerHeight
          progress.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + '%'
        }
        parallaxEls.forEach((el) => {
          const f = parseFloat(el.dataset.parallax) || 0.2
          el.style.transform = `translateY(${(y * f).toFixed(1)}px)`
        })
        ticking = false
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
  })

  onBeforeUnmount(() => {
    if (onScroll) window.removeEventListener('scroll', onScroll)
    onScroll = null
  })
}
