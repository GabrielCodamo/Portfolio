import { IoLogoJavascript } from "react-icons/io";
import { SiGit, SiMongodb, SiNextdotjs, SiPostgresql, SiPrisma, SiReacthookform, SiShadcnui, SiZod } from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";
import { FaNodeJs } from "react-icons/fa6";
import { FaCss3Alt, FaHtml5, FaReact } from "react-icons/fa";

import { motion } from "framer-motion";

import typescript from "../../assets/typescript.svg"

// import Animation from "@/components/animations/animation-card";

import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image"
import { Separator } from "@/components/ui/separator";
import SectionContainer from "@/components/SectionContainer";
import { cn } from "@/lib/utils";

interface Skill {
  name: string
  card: string
  icon: React.ReactNode
}

// A ordem aqui é a ordem dos cartões na tela
const skills: Skill[] = [
  { name: "React", card: "bg-blue-400/90 border-blue-400 shadow-blue-400", icon: <FaReact className="w-10 h-10 text-blue-400/80" /> },
  { name: "Next.js", card: "bg-black border-zinc-950 shadow-zinc-950", icon: <SiNextdotjs className="w-9 h-9 text-black" /> },
  { name: "TypeScript", card: "bg-blue-600 border-blue-600 shadow-blue-600", icon: <Image src={typescript} className="w-9 h-9" alt="" /> },
  { name: "Tailwind CSS", card: "bg-indigo-600/90 border-indigo-600 shadow-indigo-600", icon: <RiTailwindCssFill className="w-8 h-8 text-indigo-600/90" /> },
  { name: "shadcn/ui", card: "bg-zinc-800 border-zinc-800 shadow-zinc-800", icon: <SiShadcnui className="w-8 h-8 text-zinc-800" /> },
  { name: "React Hook Form", card: "bg-pink-600/90 border-pink-600 shadow-pink-600", icon: <SiReacthookform className="w-8 h-8 text-pink-600/90" /> },
  { name: "Zod", card: "bg-blue-900/90 border-blue-900 shadow-blue-900", icon: <SiZod className="w-9 h-9 text-blue-900/90" /> },
  { name: "Prisma ORM", card: "bg-cyan-900/90 border-cyan-900 shadow-cyan-900", icon: <SiPrisma className="w-9 h-9 text-cyan-900/90" /> },
  { name: "PostgreSQL", card: "bg-sky-700/90 border-sky-700 shadow-sky-700", icon: <SiPostgresql className="w-9 h-9 text-sky-700/90" /> },
  { name: "MongoDB", card: "bg-green-500/90 border-green-500 shadow-green-500", icon: <SiMongodb className="w-9 h-9 text-green-500/90" /> },
  { name: "Node.js", card: "bg-emerald-600/90 border-emerald-600 shadow-emerald-600", icon: <FaNodeJs className="w-9 h-9 text-emerald-600/90" /> },
  { name: "Git", card: "bg-orange-700/90 border-orange-700 shadow-orange-700", icon: <SiGit className="w-9 h-9 text-orange-700/90" /> },
  { name: "JavaScript", card: "bg-amber-400/90 border-amber-400 shadow-amber-400", icon: <IoLogoJavascript className="w-7 h-7 text-amber-400" /> },
  { name: "HTML5", card: "bg-red-500/90 border-red-500 shadow-red-500", icon: <FaHtml5 className="w-10 h-10 text-red-600/90" /> },
  { name: "CSS3", card: "bg-blue-800/90 border-blue-800 shadow-blue-800", icon: <FaCss3Alt className="w-10 h-10 text-blue-800/80" /> },
]

export default function Skills() {
  return (
    <SectionContainer id="skills">
      <div className="container ">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="space-y-2 flex justify-center items-center">
            <div className="w-80">
              <Separator className="my-4" />
            </div>
            <motion.h2
              className="text-3xl text-shadow-amber-950 text-shadow-lg/30 font-bold flex items-center justify-center  p-4 text-center tracking-tighter sm:text-5xl"
              initial={{ opacity: 0, y: -100 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -100 }}
              transition={{ duration: 0.5, delay: 0.2 }}>
              Habilidades
            </motion.h2>
            <div className="w-80">
              <Separator className="my-4" />
            </div>
          </div>
          <div className="mx-auto w-full grid max-w-5xl items-center gap-6 pb-12 pt-5 xl:grid-cols-5 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2">
            {skills.map(({ name, card, icon }, index) => (
              <div key={name} className="flex justify-center">
                <Card className={cn("xl:w-full lg:w-full md:w-full w-80", card)}>
                  <CardContent className="px-2 py-3">
                    <motion.div
                      className="flex flex-col items-center space-y-1"
                      initial={{ opacity: 0, x: -100 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      transition={{ duration: 0.15, delay: (index + 1) * 0.1 }}
                    >
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f9f9f9]">
                        {icon}
                      </div>
                      <h3 className="text-xl text-[#f9f9f9] font-bold">{name}</h3>
                    </motion.div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionContainer>
  )
}