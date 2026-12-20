<h1 align="center">Portfólio — Gabriel de Paula</h1>

<p align="center">
  Portfólio pessoal desenvolvido com <strong>Next.js</strong>, <strong>TypeScript</strong>, <strong>Tailwind CSS</strong> e <strong>Framer Motion</strong>,<br/>
  com seções animadas em tela cheia e formulário de contato que envia e-mails de verdade.
</p>

<p align="center">
  <a href="LINK_DO_DEPLOY">🔗 Ver site no ar</a> ·
  <a href="https://www.linkedin.com/in/gabriel-de-paula-vieiralves-274a0421b/">LinkedIn</a> ·
  <a href="https://github.com/GabrielCodamo">GitHub</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Framer_Motion-12-0055FF?logo=framer&logoColor=white" alt="Framer Motion" />
</p>

<!-- Adicione um print do site em docs/preview.png -->
<p align="center">
  <img src="docs/preview.png" alt="Prévia do portfólio" width="900" />
</p>

---

## ✨ Funcionalidades

- **Seções isoladas em tela cheia**: cada seção ocupa a tela inteira e, no desktop, a rolagem trava no início de cada uma (*scroll snap*).
- **Animações com Framer Motion**: as seções aparecem e somem conforme a rolagem, e os cards de projetos entram um após o outro.
- **Formulário de contato funcional**: envia e-mail pelo Gmail (Nodemailer), com validação em tempo real e feedback de envio.
- **Layout responsivo**: grade de projetos no desktop e carrossel (Swiper) no celular e tablet.
- **Segurança na API de contato**:
  - validação no servidor com o **mesmo schema Zod** do formulário;
  - escape de HTML do conteúdo enviado (evita injeção de HTML no e-mail);
  - *rate limit* por IP (3 mensagens a cada 10 minutos);
  - campo *honeypot* contra bots de spam;
  - erros detalhados registrados só no servidor, nunca enviados ao navegador.

## 🛠️ Tecnologias

| Categoria | Ferramentas |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 |
| Linguagem | TypeScript |
| Estilização | Tailwind CSS 4, shadcn/ui |
| Animações | Framer Motion |
| Formulários | React Hook Form + Zod |
| E-mail | Nodemailer (Gmail) |
| Outros | Swiper, React Icons, Lucide, React Hot Toast, Axios |

## 📁 Estrutura

```
app/
  api/contact/route.ts      # API que valida e envia o e-mail de contato
  layout.tsx                # Layout raiz, fonte e scroll snap
  page.tsx                  # Página única com todas as seções
components/
  sections/                 # Home, Sobre, Habilidades, Projetos e Contato
  SectionContainer.tsx      # Wrapper que isola cada seção em tela cheia e anima a entrada
  project-card.tsx          # Card de projeto
  ui/                       # Componentes base (shadcn/ui)
lib/
  validations/contact.ts    # Schema Zod compartilhado entre formulário e API
public/                     # Imagens dos projetos
```

## 🚀 Como rodar localmente

**Pré-requisitos:** Node.js 20+ e npm.

```bash
# 1. Clone o repositório
git clone https://github.com/GabrielCodamo/Portfolio.git
cd Portfolio

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente
cp sample.env .env.local
# edite o .env.local (veja a seção abaixo)

# 4. Rode em modo de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

### Variáveis de ambiente

| Variável | Descrição |
| --- | --- |
| `GMAIL_USER` | Conta Gmail que envia e recebe as mensagens do formulário |
| `GMAIL_PASS` | **Senha de app** do Gmail (não é a senha normal da conta) |

> Para gerar uma senha de app, ative a verificação em duas etapas na sua Conta Google e acesse **Segurança → Senhas de app**.

### Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o build de produção |
| `npm run start` | Roda o build de produção |

## 📬 Contato

**Gabriel de Paula**

- LinkedIn: [gabriel-de-paula-vieiralves](https://www.linkedin.com/in/gabriel-de-paula-vieiralves-274a0421b/)
- GitHub: [@GabrielCodamo](https://github.com/GabrielCodamo)

Ou use o formulário de contato do próprio site 😉
