<script setup>
import { stack, stackDetail } from '@/data/site'
</script>

<template>
  <section id="stack" class="stack" data-section>
    <div class="shell stack__pad">
      <header class="head" data-reveal>
        <span class="section-eyebrow">Stack</span>
        <h2 class="section-title">Ce qui tourne au labo</h2>
        <p class="head__note mono">En développement depuis 2024</p>
      </header>
    </div>

    <!-- Marquee -->
    <div class="marquee-band" data-reveal>
      <div v-for="copy in 2" :key="copy" class="marquee" :aria-hidden="copy === 2 ? 'true' : null">
        <template v-for="(tech, i) in stack" :key="`${copy}-${i}`">
          <span class="marquee__tech">{{ tech }}</span>
          <span class="marquee__sep">·</span>
        </template>
      </div>
    </div>

    <div class="shell stack__pad">
      <dl class="detail" data-reveal>
        <div v-for="row in stackDetail" :key="row.label" class="detail__row">
          <dt class="mono">{{ row.label }}</dt>
          <dd>{{ row.value }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.stack {
  scroll-margin-top: var(--nav-h);
  padding: clamp(80px, 12vw, 160px) 0;
  border-top: 1px solid var(--line);
  overflow: hidden;
}
.stack__pad { padding: 0 clamp(24px, 5vw, 80px); }

.head { margin-bottom: 56px; }
.head__note { font-size: 12px; color: var(--muted-5); letter-spacing: 0.04em; margin-top: 16px; }

.marquee-band {
  display: flex;
  overflow: hidden;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  padding: 26px 0;
  -webkit-mask-image: linear-gradient(90deg, transparent, black 10%, black 90%, transparent);
  mask-image: linear-gradient(90deg, transparent, black 10%, black 90%, transparent);
}
.marquee-band:hover .marquee { animation-play-state: paused; }

.marquee {
  display: flex;
  align-items: baseline;
  gap: 40px;
  flex-shrink: 0;
  min-width: max-content;
  padding-right: 40px;
  animation: marqueeX 32s linear infinite;
  will-change: transform;
}
.marquee__tech {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(22px, 2.8vw, 32px);
  letter-spacing: -0.02em;
  color: oklch(0.78 0.008 55);
  white-space: nowrap;
}
.marquee__sep { font-size: clamp(22px, 2.8vw, 32px); color: var(--accent); }

.detail {
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: clamp(32px, 5vw, 64px);
  margin-top: 48px;
}
.detail__row {
  display: flex;
  align-items: baseline;
  gap: 16px;
  padding: 14px 0;
  border-top: 1px solid var(--line-soft);
}
.detail__row:nth-child(3),
.detail__row:nth-child(4) { border-bottom: 1px solid var(--line-soft); }
.detail__row dt {
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted-6);
  width: 88px;
  flex-shrink: 0;
}
.detail__row dd { font-size: 15px; font-weight: 300; color: var(--muted-2); line-height: 1.5; }

@media (max-width: 900px) {
  .detail { grid-template-columns: 1fr; }
}
</style>
