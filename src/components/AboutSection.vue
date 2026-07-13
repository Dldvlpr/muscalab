<script setup>
const socials = [
  { label: 'GitHub', href: 'https://github.com/', external: true },
  { label: 'X', href: 'https://x.com/', external: true },
  { label: 'Email', href: 'mailto:dldvlpr@gmail.com', external: false },
]
</script>

<template>
  <section id="apropos" class="about" data-section>
    <div class="shell">
      <header class="head" data-reveal>
        <span class="section-eyebrow">À propos</span>
        <h2 class="section-title">Le laboratoire</h2>
      </header>

      <div class="about__grid" data-reveal>
        <!-- Specimen — œil composé (CSS only) -->
        <div class="specimen" aria-hidden="true">
          <div class="specimen__field" />
          <div class="specimen__iris" />
          <div class="specimen__center" />
          <span class="specimen__cap mono specimen__cap--bl">specimen — œil composé</span>
          <span class="specimen__cap mono specimen__cap--tr">N°00</span>
        </div>

        <div class="bio">
          <p class="bio__lead">
            Musca Lab est un espace d'expérimentation numérique — un laboratoire personnel où le
            code rencontre la créativité.
          </p>
          <p class="bio__text">
            Chaque projet est une exploration, un prototype, une tentative de repousser les limites
            du web. Du génératif au data viz, de la typographie aux shaders — toujours en mouvement.
          </p>

          <div class="links">
            <a
              v-for="s in socials"
              :key="s.label"
              :href="s.href"
              class="link mono"
              :target="s.external ? '_blank' : undefined"
              :rel="s.external ? 'noopener noreferrer' : undefined"
            >{{ s.label }}</a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  scroll-margin-top: var(--nav-h);
  padding: clamp(80px, 12vw, 160px) clamp(24px, 5vw, 80px);
}
.head { margin-bottom: 56px; }

.about__grid {
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: clamp(32px, 5vw, 64px);
  align-items: start;
}

.specimen {
  position: relative;
  aspect-ratio: 4 / 5;
  background: oklch(0.13 0.008 55);
  border: 1px solid var(--border);
  border-radius: 10px;
  overflow: hidden;
}
.specimen__field {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle, oklch(0.70 0.135 33 / 0.16) 1.4px, transparent 1.6px);
  background-size: 18px 18px;
  -webkit-mask-image: radial-gradient(circle at 50% 46%, black 0%, black 38%, transparent 64%);
  mask-image: radial-gradient(circle at 50% 46%, black 0%, black 38%, transparent 64%);
}
.specimen__iris {
  position: absolute;
  width: 56%;
  aspect-ratio: 1;
  border-radius: 50%;
  top: 46%; left: 50%;
  transform: translate(-50%, -50%);
  background: radial-gradient(circle, oklch(0.70 0.135 33 / 0.12) 0%, transparent 70%);
}
.specimen__center {
  position: absolute;
  width: 8px; height: 8px;
  border-radius: 50%;
  top: 46%; left: 50%;
  transform: translate(-50%, -50%);
  background: var(--accent);
  box-shadow: 0 0 6px oklch(0.70 0.135 33 / 0.25);
}
.specimen__cap {
  position: absolute;
  font-size: 10px;
  letter-spacing: 0.08em;
  color: var(--muted-5);
}
.specimen__cap--bl { bottom: 16px; left: 16px; }
.specimen__cap--tr { top: 16px; right: 16px; }

.bio { display: flex; flex-direction: column; gap: 20px; padding-top: 8px; }
.bio__lead {
  font-size: clamp(17px, 1.8vw, 21px);
  font-weight: 300;
  line-height: 1.7;
  color: var(--muted-1);
  text-wrap: pretty;
}
.bio__text {
  font-size: clamp(15px, 1.5vw, 17px);
  font-weight: 300;
  line-height: 1.7;
  color: var(--muted-4);
  text-wrap: pretty;
}

.links { display: flex; gap: 10px; margin-top: 12px; flex-wrap: wrap; }
.link {
  font-size: 12px;
  color: var(--muted-5);
  padding: 7px 16px;
  border: 1px solid var(--border-strong);
  border-radius: 100px;
  transition: border-color 0.3s, color 0.3s;
}
.link:hover { border-color: oklch(0.70 0.135 33 / 0.4); color: var(--accent); }

@media (max-width: 900px) {
  .about__grid { grid-template-columns: 1fr; }
}
</style>
