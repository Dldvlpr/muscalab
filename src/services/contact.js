import emailjs from '@emailjs/browser'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

/** Le formulaire enverra réellement des mails si EmailJS est configuré. */
export const isConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY)

/**
 * Envoie le message de contact via EmailJS.
 * En l'absence de configuration, simule un envoi réussi (mode démo)
 * pour permettre de tester l'UX sans clés.
 *
 * @param {{ name: string, email: string, message: string }} data  données déjà validées par Zod
 * @returns {Promise<{ mode: 'sent' | 'demo' }>}
 */
export async function sendContactMessage(data) {
  if (!isConfigured) {
    // Mode démo : latence simulée, aucun appel réseau.
    await new Promise((r) => setTimeout(r, 700))
    return { mode: 'demo' }
  }

  await emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      from_name: data.name,
      reply_to: data.email,
      message: data.message,
    },
    { publicKey: PUBLIC_KEY },
  )

  return { mode: 'sent' }
}
