<script setup>
import SiteNav from '@/components/SiteNav.vue'
</script>

<template>
  <div>
    <SiteNav variant="back" />
    <section class="nf">
      <span class="mono nf__code">404</span>
      <h1 class="nf__title">Cette expérience n'existe pas</h1>
      <p class="nf__text">La page a peut-être muté, ou n'a jamais quitté le laboratoire.</p>
      <router-link to="/" class="nf__link mono">← Retour au lab</router-link>
    </section>
  </div>
</template>

<style scoped>
.nf {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 0 24px;
  text-align: center;
}
.nf__code { font-size: 13px; color: var(--accent); letter-spacing: 0.2em; }
.nf__title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(32px, 6vw, 56px);
  letter-spacing: -0.03em;
  text-wrap: balance;
}
.nf__text { font-size: 16px; font-weight: 300; color: var(--muted-4); max-width: 40ch; }
.nf__link {
  margin-top: 16px;
  font-size: 12px;
  color: var(--muted-4);
  padding: 10px 22px;
  border: 1px solid var(--border-strong);
  border-radius: 100px;
  transition: border-color 0.3s, color 0.3s;
}
.nf__link:hover { border-color: oklch(0.70 0.135 33 / 0.4); color: var(--accent); }
</style>
