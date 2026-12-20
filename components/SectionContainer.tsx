"use client"

import { motion, type HTMLMotionProps } from "framer-motion"
import { cn } from "@/lib/utils"

type SectionContainerProps = HTMLMotionProps<"section">

/**
 * Envolve cada seção do portfólio para que ela fique "isolada":
 * - ocupa no mínimo a altura total da tela (min-h-dvh), então a próxima seção não aparece espiando;
 * - o conteúdo fica centralizado verticalmente (sem precisar de paddings gigantes);
 * - pt-14 compensa o Header fixo (h-14);
 * - snap-start: no desktop a rolagem "trava" no início de cada seção (ver snap no <html> em layout.tsx);
 * - a seção inteira aparece ao entrar na tela e some ao sair (sem `once`),
 *   só ativa quando 25% dela está visível, então uma seção não anima enquanto a outra está em foco.
 */
export default function SectionContainer({ className, children, ...props }: SectionContainerProps) {
  return (
    <motion.section
      className={cn(
        "relative flex w-full min-h-dvh flex-col items-center justify-center pt-14 pb-10 snap-start snap-always",
        className
      )}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ amount: 0.25 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      {...props}
    >
      {children}
    </motion.section>
  )
}
