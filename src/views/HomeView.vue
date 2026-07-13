<script setup>
import { ref } from 'vue'
import SiteNav from '@/components/SiteNav.vue'
import ScrollProgress from '@/components/ScrollProgress.vue'
import HeroSection from '@/components/HeroSection.vue'
import ProjectsSection from '@/components/ProjectsSection.vue'
import StackSection from '@/components/StackSection.vue'
import JournalSection from '@/components/JournalSection.vue'
import AboutSection from '@/components/AboutSection.vue'
import ContactSection from '@/components/ContactSection.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { useIntro } from '@/composables/useIntro'
import { useScrollReveal } from '@/composables/useScrollReveal'
import { useScrollFx } from '@/composables/useScrollFx'

const root = ref(null)

useIntro(root)
useScrollReveal(root)
useScrollFx(root)
</script>

<template>
  <div ref="root">
    <SiteNav variant="home" />
    <ScrollProgress />

    <main>
      <HeroSection />
      <div class="divider" data-reveal aria-hidden="true" />
      <ProjectsSection />
      <StackSection />
      <JournalSection />
      <AboutSection />
      <ContactSection />
    </main>

    <SiteFooter />
  </div>
</template>

<style scoped>
.divider {
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, transparent 5%, oklch(0.70 0.135 33 / 0.25) 50%, transparent 95%);
}
</style>
