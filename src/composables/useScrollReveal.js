import { onMounted, onBeforeUnmount } from 'vue'

/**
 * Révèle progressivement les éléments [data-reveal] / [data-reveal-x]
 * lorsqu'ils entrent dans le viewport. Respecte prefers-reduced-motion
 * (géré via CSS) et se nettoie proprement au démontage.
 *
 * @param {import('vue').Ref<HTMLElement|null>} rootRef  racine à observer
 * @param {{ stagger?: number, threshold?: number }} [opts]
 */
export function useScrollReveal(rootRef, opts = {}) {
  const stagger = opts.stagger ?? 90
  const threshold = opts.threshold ?? 0.08
  let observer = null

  onMounted(() => {
    const root = rootRef.value
    if (!root) return

    const els = [...root.querySelectorAll('[data-reveal], [data-reveal-x]')]
    if (!els.length) return

    // Éléments déjà visibles au chargement : révélés immédiatement.
    const pending = []
    els.forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add('is-visible')
      } else {
        pending.push(el)
      }
    })
    if (!pending.length) return

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const group = [...entry.target.parentElement.querySelectorAll(
            '[data-reveal]:not(.is-visible), [data-reveal-x]:not(.is-visible)',
          )]
          const idx = group.indexOf(entry.target)
          setTimeout(() => entry.target.classList.add('is-visible'), Math.max(0, idx) * stagger)
          observer.unobserve(entry.target)
        })
      },
      { threshold },
    )

    pending.forEach((el) => observer.observe(el))
  })

  onBeforeUnmount(() => {
    if (observer) observer.disconnect()
    observer = null
  })
}
