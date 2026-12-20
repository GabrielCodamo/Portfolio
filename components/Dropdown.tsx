"use client"

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, type Variants } from "framer-motion";

import FooterHidden from "@/components/Footerhidden";
import { cn } from "@/lib/utils";

export interface NavItem {
  title: string
  href: string
}

interface DropdownProps {
  items: NavItem[]
  activeItem: string
  onSelect: (title: string) => void
}

// Painel desce do header; os links entram um após o outro
const panelVariants: Variants = {
  closed: { opacity: 0, y: -16, transition: { duration: 0.2 } },
  open: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: "easeOut", staggerChildren: 0.06, delayChildren: 0.1 },
  },
}

const itemVariants: Variants = {
  closed: { opacity: 0, x: -20 },
  open: { opacity: 1, x: 0 },
}

// Barras do ícone sanduíche que viram um "X"
const barClass = "absolute left-0 h-0.5 w-6 rounded-full bg-orange-500"

export default function Dropdown({ items, activeItem, onSelect }: DropdownProps) {
  const [open, setOpen] = useState(false)

  // Fecha com Esc e trava a rolagem da página enquanto o menu está aberto
  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    // Se a tela crescer para o tamanho do menu de desktop (sm), fecha o menu mobile
    const onResize = () => {
      if (window.innerWidth >= 640) setOpen(false)
    }

    const previousOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("resize", onResize)

    return () => {
      document.documentElement.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("resize", onResize)
    }
  }, [open])

  return (
    <div className="flex sm:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/10"
      >
        <span className="relative h-4 w-6">
          <motion.span
            className={cn(barClass, "top-0")}
            animate={open ? { top: "50%", y: "-50%", rotate: 45 } : { top: "0%", y: "0%", rotate: 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className={cn(barClass, "top-1/2 -translate-y-1/2")}
            animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className={cn(barClass, "bottom-0")}
            animate={open ? { bottom: "50%", y: "50%", rotate: -45 } : { bottom: "0%", y: "0%", rotate: 0 }}
            transition={{ duration: 0.3 }}
          />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* Fundo escurecido: clicar fora fecha o menu */}
            <motion.div
              className="fixed inset-x-0 bottom-0 top-14 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />

            <motion.nav
              id="mobile-menu"
              aria-label="Menu principal"
              className="fixed inset-x-3 top-16 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/95 p-3 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.7)] backdrop-blur-md"
              variants={panelVariants}
              initial="closed"
              animate="open"
              exit="closed"
            >
              <ul className="flex flex-col gap-1">
                {items.map((item, index) => {
                  const isActive = activeItem === item.title
                  return (
                    <motion.li key={item.title} variants={itemVariants}>
                      <Link
                        href={item.href}
                        onClick={() => {
                          onSelect(item.title)
                          setOpen(false)
                        }}
                        className={cn(
                          "flex items-center gap-4 rounded-xl px-4 py-3 text-base font-semibold transition-colors",
                          isActive
                            ? "bg-gradient-to-r from-orange-600/25 to-transparent text-orange-500"
                            : "text-[#f9f9f9] hover:bg-white/5 hover:text-orange-400"
                        )}
                      >
                        <span className={cn("text-xs tabular-nums", isActive ? "text-orange-500" : "text-[#f9f9f9]/40")}>
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {item.title}
                        {isActive && <span className="ml-auto h-2 w-2 rounded-full bg-orange-500" />}
                      </Link>
                    </motion.li>
                  )
                })}
              </ul>

              <motion.div
                variants={itemVariants}
                className="mt-3 flex items-center justify-between border-t border-white/10 px-4 pt-4 pb-1"
              >
                <span className="text-xs text-[#f9f9f9]/50">Me encontre também</span>
                <FooterHidden />
              </motion.div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
