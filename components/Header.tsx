"use client"

import { cn } from "@/lib/utils";
import { motion } from 'framer-motion'

import Dropdown, { type NavItem } from "@/components/Dropdown";
import SectionLink from "@/components/SectionLink";
import { useActiveSection } from "@/hooks/use-active-section";

const navItems: NavItem[] = [
  {
    title: "Home",
    href: "#home"
  },
  {
    title: "Sobre",
    href: "#about",
  },
  {
    title: "Habilidades",
    href: "#skills",
  },
  {
    title: "Projetos",
    href: "#projects",
  },
  {
    title: "Contato",
    href: "#contact",
  }
]

const sectionIds = navItems.map((item) => item.href.slice(1))

export default function Header() {
  const activeId = useActiveSection(sectionIds)
  const activeItem = navItems.find((item) => item.href === `#${activeId}`)?.title ?? "Home"

  return (
    <div className=" w-full">
      <header className="fixed z-50 top-0 left-0 right-0 px-4 lg:px-6 h-14 flex items-center justify-center bg-zinc-800 ">
        <motion.header
          className="w-full fixed px-4 lg:px-6 h-14 flex items-center justify-center "
          initial={{ top: -100 }}
          animate={{ top: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="w-full flex justify-between">
            <SectionLink href="#home" className="flex items-center cursor-pointer justify-center"
            >
              <span className="font-bold text-xl text-orange-500">Gabriel</span>
            </SectionLink>
            <Dropdown items={navItems} activeItem={activeItem} />
          </div>
          <nav className=" ml-auto h-full hidden sm:flex gap-4 sm:gap-6 items-center justify-center border-orange-500">
            <div className="flex flex-1 items-center justify-end space-x-2 md:justify-center md:space-x-4">
              {navItems.map((item) => (
                <SectionLink className={cn(
                  "relative px-3 py-2 font-medium transition-colors ",
                  activeItem === item.title ? "rounded-full text-orange-500 " : "text-[#f9f9f9]",
                )}
                  key={item.title}
                  href={item.href}
                >
                  {item.title}
                  {activeItem === item.title && <span className="absolute bottom-0 left-0 h-0.5 w-full bg-orange-500 " />}
                </SectionLink>
              ))}
            </div>
          </nav>
        </motion.header>
      </header>
    </div >
  )
}