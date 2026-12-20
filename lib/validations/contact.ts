import z from "zod"

export const MESSAGE_MAX = 600

/**
 * Schema único usado no formulário (client) e na API (server),
 * garantindo que as duas pontas validam exatamente as mesmas regras.
 */
export const contactFormSchema = z.object({
  email: z.string().trim().email("Informe um e-mail válido").max(254, "E-mail muito longo"),
  subject: z.string()
    .trim()
    .min(3, "O assunto precisa ter pelo menos 3 caracteres")
    .max(100, "O assunto pode ter no máximo 100 caracteres"),
  message: z.string()
    .trim()
    .min(10, "Escreva pelo menos 10 caracteres")
    .max(MESSAGE_MAX, `A mensagem pode ter no máximo ${MESSAGE_MAX} caracteres`),
  // Honeypot anti-spam: campo invisível para pessoas. Se vier preenchido, é um bot.
  website: z.string().optional(),
})

export type ContactFormData = z.infer<typeof contactFormSchema>
