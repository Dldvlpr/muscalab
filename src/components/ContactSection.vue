<script setup>
import { reactive, ref, computed } from 'vue'
import { validateContact } from '@/schemas/contact'
import { sendContactMessage, isConfigured } from '@/services/contact'

const form = reactive({ name: '', email: '', message: '', honeypot: '' })
const errors = reactive({ name: '', email: '', message: '' })

const status = ref('idle') // 'idle' | 'submitting' | 'success' | 'error'
const serverError = ref('')

const messageCount = computed(() => form.message.length)

function clearFieldError(field) {
  if (errors[field]) errors[field] = ''
}

function resetErrors() {
  errors.name = ''
  errors.email = ''
  errors.message = ''
  serverError.value = ''
}

async function onSubmit() {
  if (status.value === 'submitting') return
  resetErrors()

  const result = validateContact({ ...form })
  if (!result.success) {
    Object.assign(errors, result.errors)
    // Honeypot rempli → on ne le signale pas visuellement (piège à bot).
    if (result.errors.honeypot) {
      status.value = 'success' // On simule un succès pour ne pas informer le bot.
      return
    }
    return
  }

  status.value = 'submitting'
  try {
    await sendContactMessage(result.data)
    status.value = 'success'
    form.name = ''
    form.email = ''
    form.message = ''
  } catch (err) {
    status.value = 'error'
    serverError.value =
      "L'envoi a échoué. Réessaie dans un instant ou écris directement à dldvlpr@gmail.com."
    console.error('[contact] envoi échoué:', err)
  }
}

function reset() {
  status.value = 'idle'
  resetErrors()
}
</script>

<template>
  <section id="contact" class="contact" data-section>
    <div class="shell contact__grid">
      <header class="intro" data-reveal>
        <span class="section-eyebrow">Contact</span>
        <h2 class="section-title">Un projet, une idée&nbsp;?</h2>
        <p class="intro__text">
          Le lab est ouvert aux collaborations, aux expérimentations et aux discussions techniques.
          Écris-moi — je réponds vite.
        </p>
        <p v-if="!isConfigured" class="intro__demo mono">
          Mode démo — le formulaire valide mais n'envoie pas encore de mail.
        </p>
      </header>

      <!-- État succès -->
      <div v-if="status === 'success'" class="panel panel--ok" data-reveal>
        <div class="panel__mark">✓</div>
        <h3 class="panel__title">Message envoyé</h3>
        <p class="panel__text">Merci — je reviens vers toi rapidement.</p>
        <button type="button" class="btn btn--ghost" @click="reset">Envoyer un autre message</button>
      </div>

      <!-- Formulaire -->
      <form v-else class="form" novalidate data-reveal @submit.prevent="onSubmit">
        <div class="field">
          <label for="c-name" class="field__label mono">Nom</label>
          <input
            id="c-name"
            v-model.trim="form.name"
            type="text"
            name="name"
            autocomplete="name"
            maxlength="80"
            :aria-invalid="Boolean(errors.name)"
            :aria-describedby="errors.name ? 'err-name' : undefined"
            class="field__input"
            @input="clearFieldError('name')"
          />
          <p v-if="errors.name" id="err-name" class="field__err">{{ errors.name }}</p>
        </div>

        <div class="field">
          <label for="c-email" class="field__label mono">Email</label>
          <input
            id="c-email"
            v-model.trim="form.email"
            type="email"
            name="email"
            autocomplete="email"
            maxlength="254"
            inputmode="email"
            :aria-invalid="Boolean(errors.email)"
            :aria-describedby="errors.email ? 'err-email' : undefined"
            class="field__input"
            @input="clearFieldError('email')"
          />
          <p v-if="errors.email" id="err-email" class="field__err">{{ errors.email }}</p>
        </div>

        <div class="field">
          <div class="field__labelrow">
            <label for="c-message" class="field__label mono">Message</label>
            <span class="field__count mono" :class="{ 'field__count--warn': messageCount > 2000 }">
              {{ messageCount }}/2000
            </span>
          </div>
          <textarea
            id="c-message"
            v-model.trim="form.message"
            name="message"
            rows="5"
            maxlength="2000"
            :aria-invalid="Boolean(errors.message)"
            :aria-describedby="errors.message ? 'err-message' : undefined"
            class="field__input field__textarea"
            @input="clearFieldError('message')"
          />
          <p v-if="errors.message" id="err-message" class="field__err">{{ errors.message }}</p>
        </div>

        <!-- Honeypot anti-spam : caché aux humains, laissé vide -->
        <div class="honeypot" aria-hidden="true">
          <label for="c-website">Ne pas remplir</label>
          <input
            id="c-website"
            v-model="form.honeypot"
            type="text"
            name="website"
            tabindex="-1"
            autocomplete="off"
          />
        </div>

        <p v-if="serverError" class="form__error" role="alert">{{ serverError }}</p>

        <button type="submit" class="btn" :disabled="status === 'submitting'">
          <span v-if="status === 'submitting'">Envoi…</span>
          <span v-else>Envoyer le message</span>
        </button>
      </form>
    </div>
  </section>
</template>

<style scoped>
.contact {
  scroll-margin-top: var(--nav-h);
  padding: clamp(80px, 12vw, 160px) clamp(24px, 5vw, 80px);
  border-top: 1px solid var(--line);
}
.contact__grid {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: clamp(32px, 5vw, 72px);
  align-items: start;
}

.intro__text {
  font-size: clamp(15px, 1.5vw, 17px);
  font-weight: 300;
  line-height: 1.7;
  color: var(--muted-4);
  margin-top: 20px;
  max-width: 42ch;
  text-wrap: pretty;
}
.intro__demo {
  margin-top: 20px;
  font-size: 11px;
  color: var(--muted-6);
  padding: 8px 14px;
  border: 1px dashed var(--border-strong);
  border-radius: 8px;
  display: inline-block;
}

.form { display: flex; flex-direction: column; gap: 20px; }

.field { display: flex; flex-direction: column; gap: 8px; }
.field__labelrow { display: flex; align-items: baseline; justify-content: space-between; }
.field__label {
  font-size: 10px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted-6);
}
.field__count { font-size: 10px; color: var(--muted-7); }
.field__count--warn { color: var(--accent); }

.field__input {
  width: 100%;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 13px 16px;
  color: var(--fg);
  font-family: var(--font-sans);
  font-size: 15px;
  font-weight: 300;
  transition: border-color 0.25s, background 0.25s;
}
.field__input::placeholder { color: var(--muted-7); }
.field__input:focus {
  outline: none;
  border-color: oklch(0.70 0.135 33 / 0.5);
  background: var(--surface-hover);
}
.field__input[aria-invalid='true'] { border-color: oklch(0.62 0.17 25); }
.field__textarea { resize: vertical; min-height: 120px; line-height: 1.6; }

.field__err { font-size: 12px; color: oklch(0.72 0.15 25); }

.honeypot {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.form__error {
  font-size: 13px;
  color: oklch(0.72 0.15 25);
  padding: 12px 14px;
  border: 1px solid oklch(0.4 0.1 25);
  border-radius: 8px;
  background: oklch(0.18 0.05 25 / 0.4);
}

.btn {
  align-self: flex-start;
  font-family: var(--font-mono);
  font-size: 13px;
  letter-spacing: 0.04em;
  color: var(--bg);
  background: var(--accent);
  border: 1px solid var(--accent);
  border-radius: 100px;
  padding: 12px 28px;
  cursor: pointer;
  transition: opacity 0.25s, transform 0.25s var(--ease);
}
.btn:hover:not(:disabled) { transform: translateY(-2px); }
.btn:disabled { opacity: 0.55; cursor: progress; }
.btn--ghost {
  color: var(--muted-3);
  background: transparent;
  border-color: var(--border-strong);
  margin-top: 8px;
}
.btn--ghost:hover { color: var(--accent); border-color: oklch(0.70 0.135 33 / 0.4); transform: none; }

.panel {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  padding: 36px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
}
.panel__mark {
  width: 44px; height: 44px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: oklch(0.70 0.135 33 / 0.15);
  color: var(--accent);
  font-size: 20px;
}
.panel__title { font-family: var(--font-display); font-weight: 700; font-size: 24px; }
.panel__text { font-size: 15px; font-weight: 300; color: var(--muted-3); }

@media (max-width: 900px) {
  .contact__grid { grid-template-columns: 1fr; }
}
</style>
