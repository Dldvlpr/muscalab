<script setup>
defineProps({
  // Liens d'ancre (page d'accueil) ou lien de retour (pages internes).
  variant: { type: String, default: 'home' }, // 'home' | 'back'
  backLabel: { type: String, default: '← Retour au lab' },
  rightSlotLabel: { type: String, default: '' },
})

const links = [
  { href: '/#projets', label: 'Projets' },
  { href: '/#stack', label: 'Stack' },
  { href: '/#journal', label: 'Journal' },
  { href: '/#apropos', label: 'À propos' },
  { href: '/#contact', label: 'Contact' },
]
</script>

<template>
  <nav class="nav" data-nav>
    <template v-if="variant === 'home'">
      <div class="nav__links">
        <a v-for="l in links" :key="l.href" :href="l.href" class="nav__link">{{ l.label }}</a>
      </div>
    </template>

    <template v-else>
      <router-link to="/" class="nav__back">{{ backLabel }}</router-link>
      <span v-if="rightSlotLabel" class="nav__right">
        <slot name="right">{{ rightSlotLabel }}</slot>
      </span>
    </template>
  </nav>
</template>

<style scoped>
.nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 clamp(24px, 5vw, 80px);
  height: var(--nav-h);
  background: oklch(0.11 0.008 55 / 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--line);
}

.nav__links {
  display: flex;
  gap: 32px;
  align-items: center;
  margin-left: auto;
}

.nav__link,
.nav__back {
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--muted-4);
  transition: color 0.25s;
}
.nav__link:hover,
.nav__back:hover { color: var(--fg); }

.nav__back { text-transform: none; letter-spacing: 0; }

.nav__right {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--muted-6);
  display: flex;
  align-items: center;
  gap: 10px;
}

@media (max-width: 600px) {
  .nav__links { gap: 18px; }
}
</style>
