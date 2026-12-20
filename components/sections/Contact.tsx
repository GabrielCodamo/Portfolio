'use client'

import Link from "next/link";
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import axios from "axios";
import { AnimatePresence, motion } from "framer-motion"
import { toast } from 'react-hot-toast'

import { Loader2, Mail, MessageSquare, Send, Tag } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { SlSocialLinkedin } from "react-icons/sl";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SectionContainer from "@/components/SectionContainer";
import { cn } from "@/lib/utils";
import { contactFormSchema, MESSAGE_MAX, type ContactFormData } from "@/lib/validations/contact";

const socialLinks = [
  {
    label: "LinkedIn",
    description: "Vamos nos conectar",
    href: "https://www.linkedin.com/in/gabriel-de-paula-vieiralves-274a0421b/",
    icon: SlSocialLinkedin,
  },
  {
    label: "GitHub",
    description: "Veja meus repositórios",
    href: "https://github.com/GabrielCodamo",
    icon: FiGithub,
  },
]

// Estilo compartilhado pelos campos (input e textarea)
const fieldClass =
  "w-full rounded-lg border border-white/15 bg-zinc-950/30 pl-10 text-sm font-medium text-[#f9f9f9] placeholder:text-[#f9f9f9]/50 transition-colors focus-visible:border-orange-400 focus-visible:ring-2 focus-visible:ring-orange-400/40 focus-visible:outline-none"

function FieldError({ message }: { message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          className="text-xs font-medium text-red-300"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  )
}

export default function Contact() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset, watch } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { email: "", subject: "", message: "", website: "" },
  })

  const messageLength = watch("message")?.length ?? 0

  const onSubmit = async (data: ContactFormData) => {
    try {
      // await: o toast de sucesso só aparece se a API realmente enviou o e-mail
      await axios.post('/api/contact', { data })
      toast.success('Mensagem enviada com sucesso!', { duration: 3000 })
      reset()
    } catch (error) {
      const tooManyRequests = axios.isAxiosError(error) && error.response?.status === 429
      toast.error(
        tooManyRequests
          ? 'Muitas mensagens em pouco tempo. Tente novamente mais tarde.'
          : 'Erro ao enviar a mensagem, tente novamente mais tarde!',
        { duration: 3000 }
      )
    }
  }

  return (
    <SectionContainer id="contact" className="min-h-0 flex-1 px-4 md:px-6">
      <div className="grid w-full max-w-5xl items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">

        {/* Coluna da esquerda: chamada + canais diretos */}
        <motion.div
          className="flex flex-col items-center text-center lg:items-start lg:text-left"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-zinc-900/30 px-3 py-1 text-xs font-semibold text-[#f9f9f9] backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Aberto a novas oportunidades
          </span>

          <h2 className="text-3xl font-bold tracking-tighter text-shadow-amber-950 text-shadow-lg/30 sm:text-5xl">
            Vamos conversar?
          </h2>
          <p className="mt-4 max-w-md text-lg text-[#f9f9f9] text-shadow-amber-950 text-shadow-lg/30">
            Tem uma vaga, um projeto ou só quer trocar uma ideia? Me mande uma mensagem pelo formulário ou fale comigo direto pelas redes.
          </p>

          <div className="mt-8 flex w-full max-w-md flex-col gap-3">
            {socialLinks.map(({ label, description, href, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-white/15 bg-zinc-900/30 p-3 text-left backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-300/60 hover:bg-zinc-900/50"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f9f9f9] text-zinc-800 transition-colors group-hover:bg-orange-500 group-hover:text-[#f9f9f9]">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="flex flex-col">
                  <span className="font-semibold text-[#f9f9f9]">{label}</span>
                  <span className="text-sm text-[#f9f9f9]/70">{description}</span>
                </span>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Coluna da direita: formulário em card de vidro */}
        <motion.form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="relative mx-auto flex w-full max-w-md flex-col gap-4 rounded-2xl border border-white/15 bg-zinc-900/40 p-6 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] backdrop-blur-md sm:p-8 lg:max-w-none"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {/* Honeypot anti-spam: escondido de pessoas e leitores de tela; bots costumam preencher */}
          <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
            <label htmlFor="website">Não preencha este campo</label>
            <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-sm font-semibold text-[#f9f9f9]">E-mail</label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#f9f9f9]/60" />
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="seuemail@exemplo.com"
                aria-invalid={!!errors.email}
                className={cn(fieldClass, "h-11 md:text-sm")}
                {...register("email")}
              />
            </div>
            <FieldError message={errors.email?.message} />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="subject" className="text-sm font-semibold text-[#f9f9f9]">Assunto</label>
            <div className="relative">
              <Tag className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#f9f9f9]/60" />
              <Input
                id="subject"
                type="text"
                placeholder="Ex.: Proposta de vaga"
                aria-invalid={!!errors.subject}
                className={cn(fieldClass, "h-11 md:text-sm")}
                {...register("subject")}
              />
            </div>
            <FieldError message={errors.subject?.message} />
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-end justify-between">
              <label htmlFor="message" className="text-sm font-semibold text-[#f9f9f9]">Mensagem</label>
              <span className={cn(
                "text-xs tabular-nums",
                messageLength > MESSAGE_MAX ? "text-red-300" : "text-[#f9f9f9]/60"
              )}>
                {messageLength}/{MESSAGE_MAX}
              </span>
            </div>
            <div className="relative">
              <MessageSquare className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#f9f9f9]/60" />
              <textarea
                id="message"
                rows={4}
                placeholder="Conte um pouco sobre o que você precisa..."
                aria-invalid={!!errors.message}
                className={cn(fieldClass, "min-h-[110px] resize-none py-2.5 pr-3")}
                {...register("message")}
              />
            </div>
            <FieldError message={errors.message?.message} />
          </div>

          <motion.div whileHover={{ scale: isSubmitting ? 1 : 1.02 }} whileTap={{ scale: isSubmitting ? 1 : 0.97 }}>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="mt-1 h-12 w-full cursor-pointer rounded-full border-none bg-orange-600 text-base font-semibold text-[#f9f9f9] shadow-lg shadow-orange-900/40 transition-colors hover:bg-orange-500 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Enviando...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Send className="h-5 w-5" />
                  Enviar Mensagem
                </span>
              )}
            </Button>
          </motion.div>
        </motion.form>
      </div>
    </SectionContainer>
  )
}
