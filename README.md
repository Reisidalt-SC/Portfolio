# Portfólio — Reisidalt Santana

Portfólio pessoal desenvolvido em **React 19 + TypeScript + Vite 8 + Tailwind CSS v4 + shadcn/ui + SCSS**, reunindo projetos full-stack, APIs REST, aplicações orientadas a API Keys e um **tabuleiro de xadrez jogável** como navegação interativa entre áreas e projetos.

> **Publicação (GitHub Pages):** [https://reisidalt-sc.github.io/Portfolio/](https://reisidalt-sc.github.io/Portfolio/)

---

## Funcionalidades

- **Hero Minimalista com Fundo Quadriculado Animado:** apresentação direta com deslocamento diagonal contínuo em GPU (60fps) adaptado automaticamente aos temas escuro e claro.
- **Navegação Flutuante em Cápsula (`Navegation`):** rolagem suave entre seções (`Início`, `Competências`, `Tabuleiro`, `Projetos`, `Sobre`), alternância de tema **Dark / Light** e suporte bilíngue **PT / EN**.
- **Tabuleiro de Xadrez Jogável (`I · WEB` e `II · APIs`):**
  - Duas partidas independentes com regras reais de xadrez e IA com Minimax + poda Alpha-Beta + Piece-Square Tables (dificuldade média em `I · WEB` e difícil em `II · APIs`).
  - Peças **Rúnicas** e **Tech** autorais em SVG com identidade visual própria e efeitos sonoros procedurais via Web Audio API (com botão de silenciar).
  - Clicar em qualquer peça exibe os projetos daquela área à direita — no tabuleiro `I · WEB`, clicar em peças diferentes da mesma classe alterna aleatoriamente entre os projetos do grupo; o botão **"Ver arquitetura completa em Detalhes"** leva diretamente ao projeto no Carrossel.
- **Projetos em Detalhes (`Grade` e `Carrossel`):**
  - Filtros por categoria (`Todos`, `Front-end`, `Back-end`, `Motor APIs`), destaque visual para as tecnologias principais de cada projeto, modal detalhado com galeria de telas e zoom (no modo Grade) e visualização em tela cheia sem modal (no modo Carrossel).
  - Projetos cobertos: **Lynx Petshop**, **Diamond CO.**, **Topaz Farm**, **STREET**, **Transactions API**, **Stock API**, **Tabularium**, **Ludus** e **Eloquium**.
- **Sobre & Contato Unificados:** princípios de engenharia, informações de formação e formulário de contato com atalho para copiar e-mail.

---

## Stack Tecnológica

- **Core:** React 19, TypeScript, Vite 8.
- **Estilização & UI:** Tailwind CSS v4, SCSS (`sass`), `shadcn/ui` (`@base-ui/react`), Lucide Icons, Geist Font.
- **Motor & Áudio:** Engine própria de xadrez em TypeScript (Minimax + Alpha-Beta + Quiescence) e sintetizador sonoro em Web Audio API (zero dependências externas).
- **Qualidade & Deploy:** `tsc -b`, `oxlint` e GitHub Actions para deploy contínuo no GitHub Pages.

---

## Estrutura do Projeto

```text
Portfolio/
├── .github/workflows/
│   └── deploy-pages.yml         # Build e deploy automático no GitHub Pages
├── public/
│   ├── favicon.svg              # Monograma RS_
│   └── images/                  # Capturas reais dos projetos exibidos
├── src/
│   ├── components/
│   │   ├── about/               # Seção Sobre + Princípios de Engenharia
│   │   ├── chess/               # Tabuleiro jogável, engine IA, sons e painel lateral
│   │   ├── competencies/        # Grade de competências técnicas
│   │   ├── footer/              # Bloco de contato integrado à seção Sobre
│   │   ├── hero/                # Hero principal + fundo quadriculado animado
│   │   ├── navegation/          # Menu flutuante em cápsula (desktop e mobile)
│   │   ├── projects/            # Seção Projetos (Grade, Carrossel e Modal)
│   │   └── ui/                  # Componentes reutilizáveis shadcn/ui
│   ├── data/
│   │   ├── chess-icons.tsx      # Conjuntos autorais de peças (Rúnico e Tech)
│   │   ├── i18n.ts              # Dicionário bilíngue PT / EN
│   │   └── portfolio-data.ts    # Fonte central dos projetos, telas e coreTechs
│   ├── lib/
│   │   ├── smooth-scroll.ts     # Rolagem suave customizada via requestAnimationFrame
│   │   └── utils.ts
│   ├── App.tsx
│   ├── index.css                # Variáveis CSS da paleta Dark / Light
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

---

## Como Rodar Localmente

### Pré-requisitos
- Node.js 20+ (recomendado Node.js 22)

### Instalação e execução

```bash
npm install
npm run dev
```

### Build de produção e verificação

```bash
npm run build
npm run lint
npm run preview
```

---

## Deploy no GitHub Pages

O repositório já inclui o workflow [`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml) configurado com `VITE_BASE_PATH="/Portfolio/"`.

Para publicar:
1. Acesse **Settings → Pages** no repositório do GitHub.
2. Em **Build and deployment → Source**, selecione **GitHub Actions**.
3. A cada push na branch `main` (ou disparo manual em **Actions**), o portfólio é compilado e publicado automaticamente.

---

## Autor

**Reisidalt Santana** — Estudante de Engenharia de Software & Desenvolvedor Full Stack Júnior  
- GitHub: [Reisidalt-SC](https://github.com/Reisidalt-SC)  
- LinkedIn: [reisidalt-santana-couto](https://www.linkedin.com/in/reisidalt-santana-couto/)
