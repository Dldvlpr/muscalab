import { onMounted, onBeforeUnmount } from 'vue'

/**
 * Deux mécanismes :
 * - [data-draw]   : animation scaleX(0→1) depuis la gauche (séparateurs).
 * - [data-reveal] / [data-reveal-x] : révélation staggerée au scroll,
 *   déclenchée par section ([data-section]) pour rester fidèle au design original.
 *
 * @param {import('vue').Ref<HTMLElement|null>} rootRef
 * @param {{ stagger?: number, threshold?: number }} [opts]
 */
export function useScrollReveal(rootRef, opts = {}) {
  const stagger   = opts.stagger   ?? 90
  const threshold = opts.threshold ?? 0.06
  let sectionObs = null
  let drawObs    = null

  onMounted(() => {
    const root = rootRef.value
    if (!root) return
    const ease = 'cubic-bezier(0.16, 1, 0.3, 1)'

    // ── Séparateurs draw (scaleX) ────────────────────────────────────
    const drawEls = [...root.querySelectorAll('[data-draw]')]
    drawEls.forEach((el) => {
      el.style.transform       = 'scaleX(0)'
      el.style.transformOrigin = 'left center'
      el.style.transition      = `transform 1.4s ${ease}`
    })
    if (drawEls.length) {
      drawObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return
            entry.target.style.transform = 'scaleX(1)'
            drawObs.unobserve(entry.target)
          })
        },
        { threshold: 0.5 },
      )
      drawEls.forEach((el) => drawObs.observe(el))
    }

    // ── Scroll reveal section-level ──────────────────────────────────
    const sections = [...root.querySelectorAll('[data-section]')]

    // Éléments déjà dans le viewport au chargement : visibles immédiatement.
    sections.forEach((section) => {
      section.querySelectorAll('[data-reveal], [data-reveal-x]').forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add('is-visible')
        }
      })
    })

    sectionObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const reveals = [
            ...entry.target.querySelectorAll(
              '[data-reveal]:not(.is-visible), [data-reveal-x]:not(.is-visible)',
            ),
          ]
          reveals.forEach((el, i) => {
            setTimeout(() => el.classList.add('is-visible'), i * stagger)
          })
          sectionObs.unobserve(entry.target)
        })
      },
      { threshold },
    )

    sections.forEach((section) => sectionObs.observe(section))
  })

  onBeforeUnmount(() => {
    if (sectionObs) sectionObs.disconnect()
    if (drawObs)    drawObs.disconnect()
    sectionObs = null
    drawObs    = null
  })
}
