<script setup>
const disciplines = 'Génératif, data viz, 3D, typographie'
const tools = 'Symfony, Vue.js, Three.js, Docker'
const since = '2024 — Lyon'
</script>

<template>
  <section class="hero" data-section>
    <div class="hero__dots" data-parallax="0.22" aria-hidden="true" />
    <div class="hero__glow" data-parallax="0.1" aria-hidden="true" />

    <div class="hero__grid shell">
      <div>
        <h1 class="hero__title" data-intro-title>Musca&nbsp;Lab<span class="accent">.</span></h1>

        <p class="hero__lead" data-intro>
          Laboratoire d'expérimentation web — projets, prototypes &amp; explorations numériques.
        </p>

        <div class="hero__status" data-intro>
          <span class="dot" />
          <span class="mono">Quatre expériences en cours</span>
        </div>
      </div>

      <div class="hero__manifest" data-intro>
        <p class="hero__statement">
          Je conçois et code des expériences où l'esthétique sert la technique
          <span class="accent">—</span> et inversement.
        </p>

        <dl class="meta">
          <div class="meta__row">
            <dt class="mono">Disciplines</dt>
            <dd>{{ disciplines }}</dd>
          </div>
          <div class="meta__row">
            <dt class="mono">Outils</dt>
            <dd>{{ tools }}</dd>
          </div>
          <div class="meta__row meta__row--last">
            <dt class="mono">Depuis</dt>
            <dd>{{ since }}</dd>
          </div>
        </dl>
      </div>
    </div>

    <div class="masthead" data-hero-fade>
      <div class="masthead__meta mono">
        <span>Développement créatif</span>
        <span class="sep">/</span>
        <span>Lyon, FR</span>
        <span class="sep">/</span>
        <span class="avail"><span class="dot dot--pulse" />Disponible</span>
      </div>
      <div class="masthead__scroll">
        <span class="mono">Scroll</span>
        <span class="scroll-line" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.accent { color: var(--accent); }

.hero {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 80px clamp(24px, 5vw, 80px) 96px;
  position: relative;
  overflow: hidden;
}

.hero__dots {
  position: absolute;
  inset: -35% 0 0 0;
  background-image: radial-gradient(circle, oklch(0.70 0.135 33 / 0.045) 1.2px, transparent 1.2px);
  background-size: 26px 26px;
  pointer-events: none;
  will-change: transform;
}
.hero__glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 25% 45%, oklch(0.70 0.135 33 / 0.035) 0%, transparent 55%);
  pointer-events: none;
  will-change: transform;
}

.hero__grid {
  position: relative;
  z-index: 1;
  width: 100%;
  display: grid;
  grid-template-columns: 1.25fr 0.85fr;
  gap: clamp(32px, 6vw, 88px);
  align-items: center;
}

.hero__title {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(44px, 7.5vw, 96px);
  line-height: 0.98;
  letter-spacing: -0.025em;
}

.hero__lead {
  font-size: clamp(16px, 1.8vw, 21px);
  font-weight: 300;
  line-height: 1.65;
  color: var(--muted-4);
  max-width: 460px;
  margin-top: clamp(20px, 3vw, 32px);
  text-wrap: pretty;
}

.hero__status {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 24px;
}
.hero__status .mono { font-size: 12px; color: var(--muted-6); letter-spacing: 0.03em; }

.dot { width: 5px; height: 5px; border-radius: 50%; background: var(--accent); }
.dot--pulse { width: 6px; height: 6px; animation: pulse 2.6s ease-in-out infinite; }

.hero__manifest {
  display: flex;
  flex-direction: column;
  gap: 28px;
  max-width: 420px;
}
.hero__statement {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: clamp(20px, 2.2vw, 27px);
  line-height: 1.35;
  letter-spacing: -0.015em;
  color: oklch(0.82 0.008 55);
  text-wrap: pretty;
}

.meta { display: flex; flex-direction: column; }
.meta__row {
  display: flex;
  align-items: baseline;
  gap: 16px;
  padding: 12px 0;
  border-top: 1px solid var(--line-soft);
}
.meta__row--last { border-bottom: 1px solid var(--line-soft); }
.meta__row dt {
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted-6);
  width: 88px;
  flex-shrink: 0;
}
.meta__row dd { font-size: 14px; font-weight: 300; color: var(--muted-3); line-height: 1.5; }

.masthead {
  position: absolute;
  bottom: 0; left: 0; right: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 20px clamp(24px, 5vw, 80px);
  border-top: 1px solid oklch(0.16 0.008 55);
}
.masthead__meta {
  display: flex;
  align-items: center;
  gap: clamp(20px, 3vw, 44px);
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--muted-5);
}
.masthead__meta .sep { color: var(--muted-8); }
.avail { display: flex; align-items: center; gap: 8px; }

.masthead__scroll { display: flex; align-items: center; gap: 8px; }
.masthead__scroll .mono {
  font-size: 10px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted-7);
}
.scroll-line {
  width: 22px; height: 1px;
  background: linear-gradient(90deg, var(--muted-6), transparent);
}

@media (max-width: 900px) {
  .hero__grid { grid-template-columns: 1fr; }
}
@media (max-width: 600px) {
  .masthead__meta span:nth-child(2),
  .masthead__meta span:nth-child(3),
  .masthead__meta span:nth-child(4) { display: none; }
}
</style>
