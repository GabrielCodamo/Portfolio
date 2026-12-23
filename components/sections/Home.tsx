"use client"
import * as motion from "motion/react-client"

import imagemportifolio from "../../assets/imagemportifolio.png"

import Image from "next/image";
import SectionContainer from "@/components/SectionContainer";
import SectionLink from "@/components/SectionLink";
import Link from "next/link";

import { Button } from "@/components/ui/button";

import { FiGithub } from "react-icons/fi";
import { SlSocialLinkedin } from "react-icons/sl";
import { CiMail } from "react-icons/ci";


export default function HomePage() {
  return (
    <SectionContainer id="home" className="lg:flex-row">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 200, scale: 0.5 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="origin-center"
      >
        <div className="flex items-center justify-center lg:hidden">
          <Image
            src={imagemportifolio}
            alt="Profile"
            className="shadow-xl/20 shadow-[#000000] border rounded-full w-60 h-60 "
            priority
          />
        </div>
      </motion.div>
      <div className="lg:grid lg:grid-cols-[1fr_300px] gap-20">
        <motion.div
          className="w-full lg:grid lg:max-w-[683px] "
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex flex-col items-center justify-center lg:block space-y-4">
            <div className="flex flex-col w-70 sm:w-full lg:block sm:space-y-2 justify-center items-center">
              <h1 className=" justify-center text-3xl text-gray-950 font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                Olá, sou o <span className="text-[#f9f9f9] text-shadow-amber-950 text-shadow-lg/30">Gabriel Vieiralves</span>
              </h1>
              <p className="text-[#f9f9f9] text-lg font-bold max-w-135 mt-3 ml-2 " >
                Desenvolvedor front-end júnior. Crio aplicações web com React, Next.js e TypeScript, do formulário validado à integração com banco de dados. Moro em Manaus (AM) e estou disponível para trabalho remoto.
              </p>
            </div>
            <div className="flex flex-col justify-center items-center lg:items-start">
              <div className="sm:flex gap-2 min-[400px]:flex-row hidden">
                <SectionLink href="#contact">
                  <Button className="bg-zinc-800 transition duration-700 hover:bg-zinc-800 hover:scale-110 cursor-pointer inline-flex h-10 items-center justify-center rounded-full px-8 text-sm font-medium text-primary-foreground shadow focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50">
                    Entre em Contato
                  </Button>
                </SectionLink>
                <SectionLink href="#projects">
                  <Button className="bg-transparent hover:scale-110 duration-700 hover:bg-transparent cursor-pointer shadow inline-flex h-10 items-center justify-center rounded-full px-8 text-sm font-medium text-primary-foreground transition  focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50">
                    Visualize Meus Projetos
                  </Button>
                </SectionLink>
              </div>
              <div className="flex gap-4 mt-4 lg:ml-1">
                <Link href="https://github.com/GabrielCodamo" target="_blank" rel="noreferrer">
                  <Button className="cursor-pointer rounded-full w-10.5 h-10.5 sm:w-9.5 sm:h-9.5 hover:bg-amber-600 hover:text-[#f9f9f9] bg-transparent border-1  hover:border-1 hover:border-orange-800" variant="ghost" size="icon">
                    <FiGithub className="w-5 h-5" />
                    <span className="sr-only">GitHub</span>
                  </Button>
                </Link>
                <Link href="https://www.linkedin.com/in/gabriel-vieiralves" target="_blank" rel="noreferrer">
                  <Button className="cursor-pointer rounded-full w-10.5 h-10.5 sm:w-9.5 sm:h-9.5 hover:bg-amber-600 bg-transparent border-1  hover:border-1 hover:border-orange-800 hover:text-[#f9f9f9]" size="icon">
                    <SlSocialLinkedin className="w-5 h-5" />
                    <span className="sr-only">LinkedIn</span>
                  </Button>
                </Link>
                <Link href="mailto:gabrielcodamo123@gmail.com">
                  <Button className="cursor-pointer rounded-full hover:bg-amber-600 w-10.5 h-10.5 sm:w-9.5 sm:h-9.5  bg-transparent border-1  hover:border-1 hover:border-orange-800 hover:text-[#f9f9f9]" variant="ghost" size="icon">
                    <CiMail className="w-5 h-5" />
                    <span className="sr-only">Email</span>
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 200, scale: 0.5 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="origin-center"
        >
          <div className=" items-center justify-center hidden lg:flex">
            <Image
              src={imagemportifolio}
              alt="Profile"
              className=" shadow-[-7px_5px_26px_-6px_rgba(0,_0,_0,_0.4)] border border-white rounded-full w-full h-full "
              priority
            />
          </div>
        </motion.div>
      </div>
    </SectionContainer>
  )

}

