<script setup>
import { ref } from 'vue'
import SiteNav from '@/components/SiteNav.vue'
import { useIntro } from '@/composables/useIntro'
import { useScrollReveal } from '@/composables/useScrollReveal'

const root = ref(null)
useIntro(root, { base: 100, step: 130 })
useScrollReveal(root)

const meta = [
  { label: 'Année', value: '2026' },
  { label: 'Stack', value: 'Canvas · WebGL' },
  { label: 'Statut', value: 'En cours', accent: true },
  { label: 'Type', value: 'Interactive' },
]

const notes = [
  { v: 'v0.3', text: 'moteur de particules réécrit en WebGL', accent: true },
  { v: 'v0.2', text: 'palettes générées en oklch' },
  { v: 'v0.1', text: 'premier prototype Canvas 2D' },
]
</script>

<template>
  <div ref="root">
    <SiteNav variant="back">
      <template #right>
        <span class="dot" />
        <span>morpho.muscalab.com</span>
      </template>
    </SiteNav>

    <!-- Hero projet -->
    <section class="hero">
      <div class="hero__dots" aria-hidden="true" />
      <div class="hero__inner">
        <span class="mono hero__eyebrow" data-intro>N°01 — EXPÉRIENCE</span>
        <h1 class="hero__title" data-intro>Morpho</h1>
        <p class="hero__lead" data-intro>
          Une exploration de l'art génératif — des systèmes visuels qui évoluent, mutent et se
          transforment de manière autonome.
        </p>

        <dl class="metagrid" data-intro>
          <div v-for="m in meta" :key="m.label" class="metagrid__cell">
            <dt class="mono">{{ m.label }}</dt>
            <dd :class="{ accent: m.accent }">{{ m.value }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Démo -->
    <section class="wrap">
      <div class="placeholder placeholder--wide" data-reveal>
        <span class="placeholder__tag mono">démo interactive — canvas plein écran</span>
      </div>
    </section>

    <!-- L'expérience -->
    <section class="wrap experience">
      <div class="experience__grid">
        <div data-reveal>
          <span class="section-eyebrow">L'expérience</span>
          <h2 class="experience__title">Le code est le pinceau</h2>
        </div>
        <div class="experience__body" data-reveal>
          <p class="p1">
            Morpho explore la frontière entre l'aléatoire et l'intentionnel. Chaque exécution produit
            une composition unique, générée par des règles simples qui s'assemblent en comportements
            complexes.
          </p>
          <p class="p2">
            L'interface invite à la manipulation : paramètres exposés, seeds rejouables, exports
            haute résolution. Le navigateur devient la toile.
          </p>

          <div class="notes">
            <span class="notes__title mono">Notes de labo</span>
            <div v-for="n in notes" :key="n.v" class="notes__row">
              <span class="mono notes__v" :class="{ accent: n.accent }">{{ n.v }}</span>
              <span class="notes__text">{{ n.text }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Galerie -->
    <section class="wrap gallery-wrap">
      <div class="gallery">
        <div v-for="i in 2" :key="i" class="placeholder" data-reveal>
          <span class="placeholder__tag mono">capture 0{{ i }}</span>
        </div>
      </div>
    </section>

    <!-- Footer nav -->
    <footer class="footnav">
      <div class="footnav__inner">
        <router-link to="/" class="footnav__link">← Retour au lab</router-link>
        <router-link to="/#projets" class="footnav__link footnav__link--next">
          Expérience suivante — Synapse →
        </router-link>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.accent { color: var(--accent); }
.dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); animation: pulse 2.5s ease-in-out infinite; }

.hero {
  padding: clamp(140px, 18vw, 220px) clamp(24px, 5vw, 80px) clamp(48px, 6vw, 80px);
  position: relative;
  overflow: hidden;
}
.hero__dots {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle, oklch(0.70 0.135 33 / 0.05) 1.2px, transparent 1.2px);
  background-size: 26px 26px;
  pointer-events: none;
}
.hero__inner { position: relative; z-index: 1; max-width: 1100px; margin: 0 auto; }
.hero__eyebrow { font-size: 13px; color: var(--accent); letter-spacing: 0.12em; }
.hero__title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(56px, 10vw, 120px);
  line-height: 0.95;
  letter-spacing: -0.04em;
  margin-top: 20px;
}
.hero__lead {
  font-size: clamp(17px, 2vw, 22px);
  font-weight: 300;
  line-height: 1.65;
  color: var(--muted-3);
  max-width: 560px;
  margin-top: 28px;
  text-wrap: pretty;
}

.metagrid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-top: clamp(40px, 6vw, 64px);
  max-width: 760px;
}
.metagrid__cell { display: flex; flex-direction: column; gap: 6px; }
.metagrid__cell dt {
  font-size: 10px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted-6);
}
.metagrid__cell dd { font-size: 15px; font-weight: 500; }

.wrap { padding: 0 clamp(24px, 5vw, 80px); max-width: 1100px; margin: 0 auto; }

.placeholder {
  background: var(--surface);
  background-image: repeating-linear-gradient(45deg, oklch(0.16 0.008 55) 0px, oklch(0.16 0.008 55) 1px, transparent 1px, transparent 14px);
  border: 1px solid var(--border);
  border-radius: 12px;
  display: grid;
  place-items: center;
  aspect-ratio: 4 / 3;
}
.placeholder--wide { aspect-ratio: 16 / 9; }
.placeholder__tag {
  font-size: 11px;
  color: var(--muted-7);
  padding: 8px 16px;
  border: 1px dashed var(--border-strong);
  border-radius: 6px;
}

.experience { padding-top: clamp(72px, 10vw, 140px); padding-bottom: clamp(72px, 10vw, 140px); }
.experience__grid {
  display: grid;
  grid-template-columns: 1fr 1.6fr;
  gap: clamp(32px, 5vw, 72px);
  align-items: start;
}
.experience__title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(28px, 3.5vw, 40px);
  letter-spacing: -0.02em;
  margin-top: 12px;
  line-height: 1.1;
  text-wrap: balance;
}
.experience__body { display: flex; flex-direction: column; gap: 20px; }
.experience__body p { font-size: clamp(16px, 1.6vw, 18px); font-weight: 300; line-height: 1.75; text-wrap: pretty; }
.p1 { color: var(--muted-2); }
.p2 { color: var(--muted-4); }

.notes {
  margin-top: 16px;
  padding: 24px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.notes__title { font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted-6); }
.notes__row { display: flex; gap: 16px; align-items: baseline; }
.notes__v { font-size: 12px; color: var(--muted-5); flex-shrink: 0; }
.notes__text { font-size: 14px; font-weight: 300; color: var(--muted-3); }

.gallery-wrap { padding-bottom: clamp(72px, 10vw, 140px); }
.gallery { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }

.footnav { padding: 36px clamp(24px, 5vw, 80px); border-top: 1px solid var(--line); }
.footnav__inner {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.footnav__link {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--muted-5);
  transition: color 0.25s;
}
.footnav__link:hover { color: var(--fg); }
.footnav__link--next:hover { color: var(--accent); }

@media (max-width: 900px) {
  .metagrid { grid-template-columns: repeat(2, 1fr); }
  .experience__grid { grid-template-columns: 1fr; }
  .gallery { grid-template-columns: 1fr; }
}
</style>
