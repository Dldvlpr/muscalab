<script setup>
import { journal } from '@/data/site'
</script>

<template>
  <section id="journal" class="journal" data-section>
    <div class="shell">
      <header class="head" data-reveal>
        <span class="section-eyebrow">Journal</span>
        <h2 class="section-title">Notes &amp; réflexions</h2>
      </header>

      <div class="list">
        <router-link
          v-for="entry in journal"
          :key="entry.slug"
          :to="{ name: 'article', params: { slug: entry.slug } }"
          class="entry"
          data-reveal-x
        >
          <div class="entry__main">
            <span class="mono entry__date">{{ entry.date }}</span>
            <h3 class="entry__title">{{ entry.title }}</h3>
          </div>
          <span class="entry__arrow">→</span>
        </router-link>
      </div>
    </div>
  </section>
</template>

<style scoped>
.journal {
  scroll-margin-top: var(--nav-h);
  padding: clamp(80px, 12vw, 160px) clamp(24px, 5vw, 80px);
  border-top: 1px solid var(--line);
}
.head { margin-bottom: 56px; }
.list { display: flex; flex-direction: column; }

.entry {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding: 24px 0;
  border-top: 1px solid var(--line);
  transition: padding-left 0.35s var(--ease);
}
.entry:last-child { border-bottom: 1px solid var(--line); }
.entry:hover { padding-left: 12px; }

.entry__main {
  display: flex;
  align-items: baseline;
  gap: 24px;
  flex: 1;
  min-width: 0;
}
.entry__date { font-size: 12px; color: var(--muted-7); flex-shrink: 0; }
.entry__title {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(17px, 2.2vw, 22px);
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.entry__arrow {
  font-size: 15px;
  color: var(--muted-7);
  flex-shrink: 0;
  transition: transform 0.35s var(--ease), color 0.35s;
}
.entry:hover .entry__arrow { transform: translateX(6px); color: var(--accent); }
</style>
