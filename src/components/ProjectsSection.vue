<script setup>
import { projects } from '@/data/site'
import ProjectCard from '@/components/ProjectCard.vue'
</script>

<template>
  <section id="projets" class="projects" data-section>
    <div class="shell">
      <header class="head" data-reveal>
        <span class="section-eyebrow">Projets</span>
        <h2 class="section-title">Explorations &amp; expériences</h2>
      </header>

      <div class="bento">
        <ProjectCard v-for="p in projects" :key="p.name" :project="p" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects {
  scroll-margin-top: var(--nav-h);
  padding: clamp(80px, 12vw, 160px) clamp(24px, 5vw, 80px);
}
.head { margin-bottom: 56px; }

.bento {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: 300px 300px 240px;
  gap: 14px;
}

@media (max-width: 900px) {
  .bento { grid-template-columns: 1fr; grid-template-rows: auto; }
}
</style>
