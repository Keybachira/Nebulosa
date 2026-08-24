<div align="center">

# 🌌 NEBULOSA

**Uma experiência digital construída para ir além do comum.**

Projeto web moderno com foco em experiência, arquitetura, performance e identidade visual.

[![GitHub](https://img.shields.io/badge/GitHub-Keybachira%2FNebulosa-181717?style=for-the-badge&logo=github)](https://github.com/Keybachira/Nebulosa)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Bun](https://img.shields.io/badge/Bun-000000?style=for-the-badge&logo=bun&logoColor=white)](https://bun.sh/)

</div>

---

## ✦ Sobre

**Nebulosa** é um projeto web experimental que combina tecnologia, design e experiência digital, construído com uma identidade própria — não apenas mais uma aplicação convencional.

> **Filosofia:** construir primeiro a possibilidade, refinar depois a perfeição.

O nome remete a algo ainda em formação: um espaço de experimentação de onde novas interfaces e ideias podem nascer. Está em **desenvolvimento ativo**, então arquitetura e funcionalidades evoluem continuamente.

---

## 🧬 Stack

| Camada | Tecnologia |
|---|---|
| Linguagem | TypeScript |
| Interface | React |
| Build/Dev | Vite |
| Runtime | Bun (compatível com Node.js) |
| Qualidade | ESLint + Prettier |
| Dados | SQL (migrations) |
| Versionamento | Git + GitHub |

---

## 🏗️ Arquitetura

```
Nebulosa/
├── src/           → código principal da aplicação (cliente)
├── server/        → lógica de backend
├── migrations/     → alterações versionadas do banco de dados
├── scripts/        → automações e tarefas auxiliares
├── public/         → imagens, ícones, fontes e assets
├── screenshots/     → capturas e referências visuais
├── .grok/          → configurações específicas do ambiente
├── AGENTS.md        → convenções para desenvolvimento assistido por agentes
└── startup.sh       → script de inicialização
```

**Separação de responsabilidades:**

```
        NEBULOSA
           │
   ┌───────┼───────┐
   ▼       ▼       ▼
 CLIENT  SERVER   DATA
 (src/) (server/) (migrations/)
   │       │       │
   └───────┼───────┘
           ▼
        SCRIPTS
```

---

## 🚀 Começando

**Pré-requisitos:** Git, Bun (versão recente), navegador moderno.

```bash
# Clonar e entrar na pasta
git clone https://github.com/Keybachira/Nebulosa.git
cd Nebulosa

# Instalar dependências
bun install

# Ambiente de desenvolvimento
bun run dev        # → http://localhost:5173

# Build de produção
bun run build
bun run preview    # testar a build localmente
```

> Consulte sempre o `package.json` para os scripts mais atuais.

---

## 🧹 Qualidade de código

| Comando | Função |
|---|---|
| `bun run lint` | Roda o ESLint (erros, padrões, bugs potenciais) |
| `bunx prettier --write .` | Formata os arquivos com Prettier |

**Fluxo recomendado:**

```
código → dev → testar → lint → format → git status → commit → push
```

---

## 🌿 Git Workflow

- Branch principal: `main`
- Novas features em branches próprias:

```bash
git checkout -b feature/nova-funcionalidade
git add .
git commit -m "feat: adiciona nova funcionalidade"
git push -u origin feature/nova-funcionalidade
```

**Commits semânticos:**

| Prefixo | Uso |
|---|---|
| `feat:` | nova funcionalidade |
| `fix:` | correção de bug |
| `docs:` | documentação |
| `refactor:` | reorganização de código |
| `style:` | ajustes visuais |
| `perf:` | otimização |
| `chore:` | manutenção/dependências |

---

## 🔐 Segurança

- **Nunca** commitar `.env`, API keys ou secrets no frontend.
- Validar todos os dados recebidos no servidor.
- Manter dependências atualizadas e revisar permissões.
- `.gitignore` já cobre `node_modules/`, `.env*`, `dist/`, `build/`, `coverage/`, `*.log`, etc.

Se uma credencial vazar: **revogue → gere uma nova → remova do código → audite o histórico do Git.**

---

## 🎨 Direção visual

Identidade baseada em: **moderna · experimental · imersiva · limpa · expressiva.**

A experiência é construída através de composição, movimento (animação com propósito), tipografia consciente, interação natural e performance constante — nunca só estética decorativa.

---

## 🧠 Princípios

| # | Princípio | Ideia central |
|---|---|---|
| 01 | Identidade | Não reproduzir templates genéricos |
| 02 | Performance | Cada dependência/animação precisa justificar sua existência |
| 03 | Arquitetura | Responsabilidades separadas facilitam evolução |
| 04 | Experiência | O usuário deve sentir uma experiência, não só componentes |
| 05 | Experimentação | O projeto é também um laboratório de ideias |

---

## 🛣️ Roadmap

- 🟢 **Fundação** — repositório, TS, Vite, ESLint, Prettier, estrutura de pastas *(concluído)*
- 🟡 **Experiência** — identidade visual, responsividade, microinterações, acessibilidade
- 🟠 **Backend** — APIs, tratamento de erros, validação, autenticação, segurança
- 🔵 **Dados** — modelagem, camada de acesso, backup, ambiente de produção
- 🟣 **Produção** — build, deploy, monitoramento, logs, auditorias

---

## 📱 Responsividade & ♿ Acessibilidade

Suporte planejado para desktop, tablet e mobile (landscape/portrait), com foco em navegação por teclado, contraste, semântica HTML, labels, leitores de tela e `prefers-reduced-motion`.

---

## 🤝 Contribuindo

Desenvolvido atualmente por **Aquiles Gonçalves (Keybachira)**.

```bash
git checkout -b feature/minha-feature
git commit -m "feat: adiciona minha feature"
git push -u origin feature/minha-feature
```

Ao reportar bugs, inclua: descrição, comportamento esperado vs. atual, passos para reproduzir, ambiente e screenshots.

---

## 📜 Licença

Licença ainda não definida — até lá, o código **não** deve ser tratado como open-source de uso livre.

---

<div align="center">

## 🌐 Links

[Repositório](https://github.com/Keybachira/Nebulosa) · [GitHub](https://github.com/Keybachira) · [Portfólio](https://aquiles-bachira.vercel.app/)

<br/>

**✦ NEBULOSA**
*Build beyond the ordinary.*
Código · Design · Experiência · Exploração

</div>
