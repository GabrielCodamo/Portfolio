import { Card } from "@/components/ui/card";

import { PiStudentBold } from "react-icons/pi";
import { LuFolderCode } from "react-icons/lu";
import { FaCode } from "react-icons/fa6";
import { motion } from "framer-motion";
import imagemportifolio from "../../assets/imagemportifolio.png"
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import SectionContainer from "@/components/SectionContainer";

export default function About() {
  return (
    <SectionContainer id="about">
      <div className="flex items-center justify-center text-center ">
        <div className="w-80">
          <Separator className="my-4" />
        </div>
        <motion.h2
          className="text-3xl text-shadow-amber-950 text-shadow-lg/30 font-bold flex items-center justify-center p-4 text-center tracking-tighter sm:text-5xl"
          initial={{ opacity: 0, y: -100 }}
          whileInView={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -100 }}
          transition={{ duration: 0.5, delay: 0.2 }}>
          Sobre Mim
        </motion.h2>
        <div className="w-80">
          <Separator className="my-4" />
        </div>
      </div>
      <div className="flex w-full justify-center space-x-9 items-start">
        <motion.div className="lg:flex hidden justify-center items-center mt-10"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ duration: 0.5 }}>
          {/* <Image src={perfilSobremim}
            alt="imagem da seção sobre mim"
            className="w-77 h-77 shadow-xl/30  border border-white rounded-full" /> */}
          <Image
            src={imagemportifolio}
            alt="Imagem da seção sobre mim"
            priority
            quality={100}
            className="w-79 h-79 shadow-[3px_14px_23px_3px_rgba(0,_0,_0,_0.4)] border border-[#4F1D00] rounded-full"
          />
        </motion.div>
        <div className="flex flex-col items-center justify-end w-[600px] space-y-4 mt-10">
          <div className="flex sm:inline sm:w-full w-74">
            <motion.div
              className="font-[500] sm:w-155 space-y-3 text-lg text-shadow-amber-950 text-shadow-lg/30"
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}>
              <p>
                Sou desenvolvedor front-end júnior, com projetos próprios publicados em React, Next.js (App Router) e TypeScript. Trabalho com componentes reutilizáveis em Tailwind CSS e shadcn/ui, formulários validados com React Hook Form e Zod, e bancos de dados com Prisma.
              </p>
              <p>
                Antes, fui estagiário de suporte de TI na AlenarTech, com atendimento direto a usuários. Busco uma vaga de desenvolvedor front-end júnior.
              </p>
            </motion.div>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              transition={{ duration: 0.20, delay: 3 * 0.1 }}>
              <Card className="flex py-4 px-5 border-2 bg-transparent shadow-xl/20 border-transparent">
                <FaCode className="w-8 h-8 text-[#f9f9f9]" />
                <span className="font-extrabold text-[#f9f9f9] text-shadow-amber-950 text-shadow-lg/30">Tecnologias</span>
                <p className="text-[#f9f9f9] font-bold text-sm text-shadow-amber-950 text-shadow-lg/30">React, Next.js, TypeScript e Tailwind CSS</p>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              transition={{ duration: 0.20, delay: 4 * 0.1 }}>
              <Card className="flex py-4 px-5 border-2 bg-transparent shadow-xl/20 border-transparent">
                <PiStudentBold className="w-8 h-8 text-[#f9f9f9]" />
                <span className="font-extrabold text-[#f9f9f9] text-shadow-amber-950 text-shadow-lg/30">Formação</span>
                <p className="text-[#f9f9f9] font-bold text-sm text-shadow-amber-950 text-shadow-lg/30">Sistemas de Informação, FAMETRO (início em 2019, curso interrompido na fase final)</p>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              transition={{ duration: 0.20, delay: 5 * 0.1 }}>
              <Card className="flex py-4 px-5 border-2 bg-transparent shadow-xl/20 border-transparent">
                <LuFolderCode className="w-8 h-8 text-[#f9f9f9]" />
                <span className="font-extrabold text-[#f9f9f9] text-shadow-amber-950 text-shadow-lg/30">Projetos</span>
                <p className="text-[#f9f9f9] font-bold text-sm text-shadow-amber-950 text-shadow-lg/30">Aplicações publicadas com React, Next.js e TypeScript</p>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </SectionContainer>
  )
}