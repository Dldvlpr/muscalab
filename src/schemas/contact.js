import { z } from 'zod'

/**
 * Schéma de validation du formulaire de contact.
 *
 * Sécurité :
 *  - Longueurs bornées (anti-DoS / anti-payload).
 *  - `honeypot` doit rester vide : piège à bots (rempli par les scripts
 *    automatiques, invisible pour les humains).
 *  - `.trim()` normalise les entrées ; l'échappement à l'affichage est
 *    assuré par Vue (jamais de v-html sur ces valeurs).
 */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Le nom doit contenir au moins 2 caractères.')
    .max(80, 'Le nom est trop long (80 caractères max).'),

  email: z
    .string()
    .trim()
    .min(1, 'L’email est requis.')
    .max(254, 'L’email est trop long.')
    .email('Adresse email invalide.'),

  message: z
    .string()
    .trim()
    .min(10, 'Le message doit contenir au moins 10 caractères.')
    .max(2000, 'Le message est trop long (2000 caractères max).'),

  // Champ piège : doit rester vide.
  honeypot: z
    .string()
    .max(0, 'Envoi refusé.')
    .optional()
    .default(''),
})

/**
 * Valide un objet brut et renvoie soit les données typées, soit une map
 * champ → message d'erreur (premier message par champ).
 *
 * @param {unknown} raw
 * @returns {{ success: true, data: object } | { success: false, errors: Record<string,string> }}
 */
export function validateContact(raw) {
  const result = contactSchema.safeParse(raw)
  if (result.success) return { success: true, data: result.data }

  const errors = {}
  for (const issue of result.error.issues) {
    const key = issue.path[0]
    if (key && !errors[key]) errors[key] = issue.message
  }
  return { success: false, errors }
}
