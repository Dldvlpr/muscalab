<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import SiteNav from '@/components/SiteNav.vue'
import { useIntro } from '@/composables/useIntro'
import { articles } from '@/data/site'

const props = defineProps({
  slug: { type: String, required: true },
})

const router = useRouter()
const root = ref(null)
useIntro(root, { base: 100, step: 120 })

// Fallback sur le premier article si le slug est inconnu (les 3 entrées
// du journal pointent vers le même contenu de démo).
const article = computed(() => articles[props.slug] ?? articles['sur-quoi-je-travaille'])
</script>

<template>
  <div ref="root">
    <SiteNav variant="back" right-slot-label="journal" />

    <article class="article">
      <div class="article__inner">
        <div class="article__meta" data-intro>
          <span class="mono date">{{ article.date }}</span>
          <span class="line" />
          <span class="mono time">{{ article.readingTime }}</span>
        </div>

        <h1 class="article__title" data-intro>{{ article.title }}</h1>

        <div class="tags" data-intro>
          <span v-for="t in article.tags" :key="t" class="tag mono">{{ t }}</span>
        </div>

        <div class="body" data-intro>
          <p v-for="(p, i) in article.paragraphs" :key="i" class="body__p">{{ p }}</p>

          <blockquote class="quote">
            <span class="quote__rule" />
            <p class="quote__text">{{ article.quote }}</p>
            <span class="quote__rule" />
          </blockquote>

          <figure class="figure">
            <div class="placeholder">
              <span class="placeholder__tag mono">{{ article.figureLabel }}</span>
            </div>
            <figcaption class="mono">{{ article.figureCaption }}</figcaption>
          </figure>

          <p class="body__p">{{ article.outro }}</p>
          <p class="signature mono">{{ article.signature }}</p>
        </div>
      </div>
    </article>

    <footer class="footnav">
      <div class="footnav__inner">
        <router-link to="/#journal" class="footnav__link">← Toutes les notes</router-link>
        <a class="footnav__link footnav__link--next" href="#" @click.prevent="router.push('/#journal')">
          Note suivante →
        </a>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.article { padding: clamp(140px, 18vw, 200px) clamp(24px, 5vw, 80px) clamp(72px, 10vw, 120px); }
.article__inner { max-width: 680px; margin: 0 auto; }

.article__meta { display: flex; align-items: center; gap: 16px; }
.date { font-size: 12px; color: var(--accent); letter-spacing: 0.08em; }
.line { width: 24px; height: 1px; background: var(--border-strong); }
.time { font-size: 12px; color: var(--muted-6); }

.article__title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(36px, 6vw, 60px);
  line-height: 1.05;
  letter-spacing: -0.03em;
  margin-top: 24px;
  text-wrap: balance;
}

.tags { display: flex; gap: 8px; margin-top: 24px; }
.tag {
  font-size: 10px;
  padding: 4px 12px;
  border: 1px solid var(--border-strong);
  border-radius: 100px;
  color: var(--muted-5);
}

.body { margin-top: clamp(40px, 6vw, 56px); display: flex; flex-direction: column; gap: 28px; }
.body__p {
  font-size: clamp(17px, 1.8vw, 19px);
  font-weight: 300;
  line-height: 1.8;
  color: var(--muted-2);
  text-wrap: pretty;
}

.quote {
  padding: 32px 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: center;
  text-align: center;
}
.quote__rule { width: 40px; height: 2px; background: var(--accent); }
.quote__text {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(20px, 2.6vw, 26px);
  line-height: 1.4;
  letter-spacing: -0.01em;
  color: oklch(0.85 0.005 85);
  max-width: 480px;
  text-wrap: balance;
}

.figure { display: flex; flex-direction: column; gap: 8px; }
.placeholder {
  aspect-ratio: 16 / 9;
  background: var(--surface);
  background-image: repeating-linear-gradient(45deg, oklch(0.16 0.008 55) 0px, oklch(0.16 0.008 55) 1px, transparent 1px, transparent 14px);
  border: 1px solid var(--border);
  border-radius: 10px;
  display: grid;
  place-items: center;
}
.placeholder__tag {
  font-size: 11px;
  color: var(--muted-7);
  padding: 8px 16px;
  border: 1px dashed var(--border-strong);
  border-radius: 6px;
}
.figure figcaption { font-size: 11px; color: var(--muted-7); text-align: center; }

.signature { font-size: 13px; color: var(--muted-5); margin-top: 8px; }

.footnav { padding: 36px clamp(24px, 5vw, 80px); border-top: 1px solid var(--line); }
.footnav__inner {
  max-width: 680px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.footnav__link { font-family: var(--font-mono); font-size: 12px; color: var(--muted-5); transition: color 0.25s; }
.footnav__link:hover { color: var(--fg); }
.footnav__link--next:hover { color: var(--accent); }
</style>
