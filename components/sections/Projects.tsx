import { ProjectCard } from "../project-card";
import { Separator } from "@/components/ui/separator";
import SectionContainer from "@/components/SectionContainer";

import { motion } from "framer-motion";
// import CarouselMobile from "@/components/Carouselmobile";
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import '@/app/globals.css';

import { Pagination, Autoplay } from 'swiper/modules';

// import { CarouselItem } from "@/components/ui/carousel"
// import { Card, CardContent } from "@/components/ui/card"

interface ProjectCardProps {
  title: string
  description: string
  tags: string[]
  demoUrl?: string
  githubUrl: string
  imageUrl: number
}

const ProjectCardData: ProjectCardProps[] = [
  {
    title: "Lista de Tarefas com Banco de Dados",
    description: "Aplicação completa de tarefas, com filtros por status, busca e calendário de prazos. Usa Server Components, Server Actions e formulários validados com Zod.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Prisma", "PostgreSQL", "Zod"],
    demoUrl: "https://todolist-with-database.vercel.app/",
    githubUrl: "https://github.com/GabrielCodamo/todolist-with-database",
    imageUrl: 3,
  },
  {
    title: "Sistema de Login e Cadastro",
    description: "Cadastro e login com NextAuth, senhas protegidas com hash bcrypt e dados em MongoDB via Prisma.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "NextAuth", "Prisma", "MongoDB"],
    demoUrl: "https://loginnext-gabrielcodamos-projects.vercel.app",
    githubUrl: "https://github.com/GabrielCodamo/loginnext",
    imageUrl: 2,
  },
  {
    title: "Lista de Compras",
    description: "Lista de compras simples, feita em React com Vite.",
    tags: ["React", "Vite", "Tailwind CSS", "shadcn/ui"],
    githubUrl: "https://github.com/GabrielCodamo/mp-lista-de-compras-em-react",
    imageUrl: 5,
  },
]

export default function Projects() {
  return (
    <SectionContainer id="projects">
      <motion.span
        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-zinc-900/30 px-3 py-1 text-xs font-semibold text-[#f9f9f9] backdrop-blur-sm"
        initial={{ opacity: 0, y: -60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}>
        {ProjectCardData.length} projetos em destaque
      </motion.span>
      <div className="flex w-full flex-col justify-center items-center">
        <div className="flex items-center justify-center text-center">
          <div className="w-80">
            <Separator className="my-4" />
          </div>
          <motion.h2
            className="text-3xl p-4 text-shadow-amber-950 text-shadow-lg/30 font-bold flex items-center justify-center  text-center tracking-tighter sm:text-5xl"
            initial={{ opacity: 0, y: -100 }}
            whileInView={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            transition={{ duration: 0.5, delay: 0.2 }}>
            Meus Projetos
          </motion.h2>
          <div className="w-80">
            <Separator className="my-4" />
          </div>
        </div>
        <div className=" w-full max-w-5xl lg:grid lg:grid-cols-1 flex justify-center sm:py-3 ">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-3  gap-6"
            initial={{ opacity: 0, y: 100, scale: 0.5 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.5 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            {
              ProjectCardData.map((data, index) => (
                <ProjectCard
                  key={index}
                  className={`hidden sm:flex w-125 lg:w-full`}
                  title={data.title}
                  description={data.description}
                  tags={data.tags}
                  demoUrl={data.demoUrl}
                  githubUrl={data.githubUrl}
                  imageUrl={data.imageUrl}
                />
              ))
            }
          </motion.div>
          <div className="flex w-full justify-center sm:hidden mb-6">
            {/* <CarouselMobile>
              {ProjectCardData.map((data, index) => (
                <CarouselItem key={index} className="">
                  <div className="grid grid-cols-1 py-3">
                    <ProjectCard
                      className="flex sm:hidden"
                      title={data.title}
                      tags={data.tags}
                      description={data.description}
                      demoUrl={data.demoUrl}
                      githubUrl={data.githubUrl}
                      imageUrl={data.imageUrl}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselMobile> */}
            <Swiper
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              slidesPerView={1}
              spaceBetween={30}
              loop={true}
              pagination={{
                clickable: true,
              }}
              modules={[Pagination, Autoplay]}
              className="mySwiper "
            >{ProjectCardData.map((data, index) => (
              <SwiperSlide key={index} className="" >
                <div className="flex justify-center py-3">
                  <ProjectCard
                    className="flex sm:hidden w-80 h-106 sm:h-full mt-5"
                    title={data.title}
                    tags={data.tags}
                    description={data.description}
                    demoUrl={data.demoUrl}
                    githubUrl={data.githubUrl}
                    imageUrl={data.imageUrl}
                  />
                </div>
              </SwiperSlide>
            ))}
            </Swiper>
          </div>
        </div>
      </div>
    </SectionContainer>
  )
}