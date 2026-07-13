<script setup>
defineProps({
  project: { type: Object, required: true },
})
</script>

<template>
  <router-link :to="project.to" class="card" data-reveal :style="{ gridArea: project.area }">
    <!-- Aperçu animé (vivant au survol uniquement) -->
    <div class="preview" :class="`preview--${project.preview}`" aria-hidden="true">
      <span v-if="project.preview === 'glyph'" class="preview__glyph">Aa</span>
    </div>

    <div class="card__head">
      <span class="mono card__n">{{ project.n }}</span>
      <h3 class="card__title">{{ project.name }}</h3>
      <p class="card__desc">{{ project.desc }}</p>
    </div>

    <div class="card__foot">
      <div class="tags">
        <span v-for="t in project.tags" :key="t" class="tag mono">{{ t }}</span>
      </div>
      <span class="card__arrow">↗</span>
    </div>
  </router-link>
</template>

<style scoped>
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 30px 30px 26px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  overflow: hidden;
  transition: border-color 0.4s, background 0.4s, box-shadow 0.4s, transform 0.5s var(--ease);
}
.card:hover {
  border-color: oklch(0.70 0.135 33 / 0.3);
  background: var(--surface-hover);
  box-shadow: 0 16px 44px oklch(0 0 0 / 0.4);
  transform: translateY(-4px);
}

.card__head { position: relative; z-index: 1; }
.card__n { font-size: 11px; color: var(--muted-6); }
.card__title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(24px, 3vw, 32px);
  letter-spacing: -0.02em;
  margin-top: 16px;
}
.card__desc {
  font-size: 14px;
  font-weight: 300;
  color: var(--muted-4);
  line-height: 1.6;
  margin-top: 10px;
  max-width: 32ch;
  text-wrap: pretty;
}

.card__foot {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.tags { display: flex; gap: 6px; flex-wrap: wrap; }
.tag {
  font-size: 10px;
  padding: 3px 10px;
  border: 1px solid var(--border-strong);
  border-radius: 100px;
  color: var(--muted-5);
}
.card__arrow { font-size: 16px; color: var(--muted-7); }

/* ── Aperçus ────────────────────────────────────────────────────── */
.preview {
  position: absolute;
  inset: 0;
  opacity: 0.035;
  animation-play-state: paused !important;
  transition: opacity 0.55s ease;
  pointer-events: none;
  will-change: transform, background-position;
}
.card:hover .preview {
  opacity: 0.12;
  animation-play-state: running !important;
}

.preview--dots {
  background-image: radial-gradient(circle, oklch(0.70 0.135 33 / 0.55) 1.4px, transparent 1.6px);
  background-size: 22px 22px;
  animation: driftField 16s linear infinite;
}
.preview--stream {
  background-image: repeating-linear-gradient(90deg, oklch(0.70 0.135 33 / 0.5) 0 2px, transparent 2px 15px);
  background-size: 30px 100%;
  animation: streamX 5s linear infinite;
  -webkit-mask-image: linear-gradient(to top, black, transparent);
  mask-image: linear-gradient(to top, black, transparent);
}
.preview--spin {
  inset: -40%;
  background: conic-gradient(from 0deg, transparent 0deg, oklch(0.70 0.135 33 / 0.5) 90deg, transparent 180deg, oklch(0.70 0.135 33 / 0.3) 270deg, transparent 360deg);
  animation: spin 14s linear infinite;
}
.preview--glyph {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-right: 36px;
  overflow: hidden;
  animation: glyphFloat 9s ease-in-out infinite;
}
.preview__glyph {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 200px;
  line-height: 0.7;
  color: oklch(0.70 0.135 33 / 0.5);
  letter-spacing: -0.04em;
}

@media (max-width: 900px) {
  .card { grid-area: auto !important; min-height: 220px; }
}
</style>
