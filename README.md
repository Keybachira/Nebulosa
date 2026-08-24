# 🌌 Nebulosa

<div align="center">

# NEBULOSA

### Uma experiência digital construída para ir além do comum.

Projeto web moderno desenvolvido com foco em **experiência, arquitetura, performance e identidade visual**.

<br />

[![GitHub](https://img.shields.io/badge/GitHub-Keybachira%2FNebulosa-181717?style=for-the-badge&logo=github)](https://github.com/Keybachira/Nebulosa)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Bun](https://img.shields.io/badge/Bun-000000?style=for-the-badge&logo=bun&logoColor=white)](https://bun.sh/)

</div>

---

## ✦ Sobre o projeto

**Nebulosa** é um projeto web experimental desenvolvido para explorar uma combinação entre tecnologia, design e experiência digital.

A proposta é construir uma plataforma que não pareça apenas mais uma aplicação web convencional.

O projeto busca criar uma identidade própria através de:

- interfaces modernas;
- arquitetura organizada;
- experiências interativas;
- código TypeScript;
- desenvolvimento rápido;
- separação clara entre cliente e servidor;
- estrutura preparada para evolução;
- integração com dados e migrations;
- experimentação visual.

Nebulosa encontra-se em **desenvolvimento ativo**, portanto sua arquitetura e funcionalidades podem evoluir ao longo do projeto.

---

# 🎯 Objetivo

O objetivo principal do Nebulosa é criar uma base tecnológica sólida para uma experiência digital moderna, mantendo um equilíbrio entre:

> **Design + Tecnologia + Performance + Experiência**

O projeto não foi pensado apenas para funcionar.

Ele foi pensado para poder **evoluir**.

---

# 🧠 Conceito

O nome **Nebulosa** representa a ideia de algo que ainda está tomando forma.

Assim como uma nebulosa pode dar origem a novas estruturas, o projeto funciona como um espaço de experimentação onde novas ideias, interfaces e funcionalidades podem surgir.

A filosofia do projeto é:

> **Construir primeiro a possibilidade. Refinar depois a perfeição.**

---

# ✨ Características

O projeto possui uma arquitetura preparada para trabalhar com diferentes áreas da aplicação.

### Interface

- aplicação web moderna;
- componentes reutilizáveis;
- TypeScript;
- desenvolvimento baseado em Vite;
- estrutura preparada para experiências interativas;
- assets públicos organizados.

### Backend

O projeto possui uma camada dedicada para lógica de servidor:

```text
server/

Essa separação permite que funcionalidades de backend evoluam sem misturar responsabilidades com a interface.

Dados

O projeto possui uma estrutura própria para migrations:

migrations/

Isso permite controlar alterações na estrutura do banco de dados de forma organizada e versionada.

Automação

Scripts específicos ficam separados em:

scripts/

Isso evita colocar lógica de desenvolvimento diretamente dentro da aplicação principal.

🧬 Stack tecnológica
Tecnologia	Utilização
TypeScript	Linguagem principal
React	Construção da interface
Vite	Desenvolvimento e build
Bun	Runtime e gerenciamento de dependências
Node.js	Compatibilidade de ambiente
ESLint	Análise e qualidade do código
Prettier	Formatação do código
SQL	Estrutura e migrations de dados
Git	Controle de versão
GitHub	Hospedagem do código
🏗️ Arquitetura

A organização atual do projeto segue uma separação de responsabilidades:

Nebulosa/
│
├── .grok/
│   └── Configurações específicas do ambiente/projeto
│
├── migrations/
│   └── Alterações versionadas do banco de dados
│
├── public/
│   └── Arquivos e recursos públicos
│
├── screenshots/
│   └── Capturas e referências visuais
│
├── scripts/
│   └── Scripts auxiliares e automações
│
├── server/
│   └── Lógica relacionada ao servidor
│
├── src/
│   └── Código principal da aplicação
│
├── .gitignore
├── .prettierrc
├── AGENTS.md
├── bun.lock
├── eslint.config.mjs
├── package.json
├── package-lock.json
├── startup.sh
├── tsconfig.json
└── vite.config.ts
📂 Estrutura das principais pastas
src/

É o núcleo da aplicação.

Aqui fica o código principal responsável pela experiência web.

src/

A organização interna pode evoluir conforme novas funcionalidades forem adicionadas.

server/

Responsável pela lógica executada no lado do servidor.

server/

A separação permite manter responsabilidades de backend fora da camada visual.

migrations/

Contém as alterações versionadas relacionadas ao banco de dados.

migrations/

Migrations são importantes para que alterações na estrutura dos dados possam ser reproduzidas e controladas através do Git.

public/

Armazena recursos públicos utilizados pela aplicação.

Exemplos:

public/
├── imagens
├── ícones
├── fontes
└── outros assets
scripts/

Contém scripts auxiliares utilizados durante desenvolvimento, automação ou manutenção do projeto.

scripts/
screenshots/

Diretório utilizado para armazenar capturas de tela e referências visuais do projeto.

screenshots/

Esse diretório também pode ser utilizado posteriormente para documentar a evolução visual do Nebulosa.

.grok/

Diretório reservado para configurações específicas utilizadas pelo projeto.

.grok/
🚀 Instalação
Pré-requisitos

Antes de iniciar o projeto, certifique-se de possuir:

Git;
Bun;
navegador moderno;
acesso ao repositório.

Recomenda-se utilizar uma versão recente do Bun.

📥 Clonar o projeto

Clone o repositório:

git clone https://github.com/Keybachira/Nebulosa.git

Entre na pasta:

cd Nebulosa
📦 Instalar dependências

O projeto utiliza Bun.

Execute:

bun install

Isso instalará as dependências necessárias para executar o projeto.

▶️ Executar em desenvolvimento

Para iniciar o ambiente de desenvolvimento:

bun run dev

Depois disso, o Vite exibirá no terminal o endereço local da aplicação.

Normalmente será algo semelhante a:

http://localhost:5173
🏭 Build de produção

Para gerar uma build de produção:

bun run build

Depois da compilação, os arquivos gerados estarão no diretório configurado pelo projeto.

🔍 Preview da build

Depois de gerar a build:

bun run preview

Isso permite testar localmente a versão compilada antes de realizar um deploy.

Os comandos disponíveis podem evoluir. Consulte sempre o package.json para verificar os scripts atuais.

🧹 Qualidade de código

Nebulosa utiliza ferramentas para manter o código consistente.

ESLint

Executar o lint:

bun run lint

O ESLint ajuda a identificar:

erros;
padrões inconsistentes;
problemas de código;
possíveis bugs;
violações das regras definidas no projeto.
Prettier

Para formatar os arquivos:

bunx prettier --write .

O projeto possui configuração própria:

.prettierrc
🗄️ Banco de dados

O projeto possui uma estrutura dedicada para migrations:

migrations/

As migrations permitem registrar alterações no banco de dados através do controle de versão.

Um exemplo conceitual:

migrations/
├── 001_initial.sql
├── 002_users.sql
├── 003_features.sql
└── ...

Os nomes e conteúdos reais das migrations devem ser consultados diretamente no diretório migrations/.

🔐 Variáveis de ambiente

Informações sensíveis não devem ser armazenadas diretamente no código ou commitadas para o GitHub.

Exemplos de informações que podem precisar de variáveis de ambiente:

DATABASE_URL=
API_KEY=
SECRET_KEY=

Arquivos de ambiente devem permanecer fora do controle de versão.

O projeto utiliza .gitignore para evitar o envio acidental desses arquivos.

🚫 Git e arquivos ignorados

O projeto possui um .gitignore configurado para impedir que arquivos desnecessários ou sensíveis sejam enviados ao GitHub.

Entre eles:

node_modules/
.env
.env.*
dist/
build/
coverage/
.vite/
.vercel/
*.log

Isso mantém o repositório limpo e reduz o risco de exposição de informações sensíveis.

🧪 Ambiente de desenvolvimento

Durante o desenvolvimento, o fluxo recomendado é:

Alterar código
     ↓
Executar aplicação
     ↓
Testar funcionalidade
     ↓
Executar ESLint
     ↓
Formatar código
     ↓
Verificar Git
     ↓
Commit
     ↓
Push

Exemplo:

bun run dev

Depois:

bun run lint

E então:

git status
git add .
git commit -m "feat: nova funcionalidade"
git push
🌿 Git Workflow

A branch principal do projeto é:

main

Para novas funcionalidades, recomenda-se trabalhar em branches separadas.

Exemplo:

git checkout -b feature/nova-funcionalidade

Depois:

git add .
git commit -m "feat: adiciona nova funcionalidade"
git push -u origin feature/nova-funcionalidade
📝 Convenção de commits

Recomenda-se utilizar commits semânticos.

Nova funcionalidade
feat: adiciona sistema de autenticação
Correção
fix: corrige erro no formulário
Documentação
docs: atualiza README
Refatoração
refactor: reorganiza arquitetura
Estilo
style: ajusta interface
Performance
perf: otimiza carregamento
Configuração
chore: atualiza dependências
🎨 Direção visual

A identidade do Nebulosa está baseada na ideia de uma experiência digital:

moderna;
experimental;
tecnológica;
imersiva;
limpa;
expressiva.

A interface não deve depender apenas de cores ou efeitos.

A experiência deve ser construída através de:

Composição

Hierarquia visual e distribuição inteligente dos elementos.

Movimento

Animações utilizadas para melhorar a experiência, e não apenas para decorar.

Tipografia

Uso consciente de escala, peso e espaçamento.

Interação

Elementos devem responder de maneira natural às ações do usuário.

Performance

A experiência visual deve continuar rápida e acessível.

🧠 Princípios do projeto
01 — Identidade

Nebulosa deve possuir uma identidade própria.

O objetivo não é reproduzir templates genéricos.

02 — Performance

Uma experiência bonita não precisa ser pesada.

Cada animação, imagem e dependência deve possuir uma razão para existir.

03 — Arquitetura

Código organizado facilita evolução.

Responsabilidades devem permanecer separadas sempre que possível.

04 — Experiência

O usuário não deve perceber apenas componentes.

Ele deve perceber uma experiência.

05 — Experimentação

Nebulosa também funciona como um laboratório.

Novas tecnologias, interações e ideias podem ser testadas dentro do projeto.

📸 Screenshots

As capturas de tela do projeto estão armazenadas em:

screenshots/

A documentação visual será atualizada conforme a interface evoluir.

Exemplo de seção futura:

![Nebulosa](./screenshots/home.png)
🛣️ Roadmap

O desenvolvimento do Nebulosa acontece por etapas.

🟢 Fundação
 Criar repositório
 Inicializar Git
 Configurar TypeScript
 Configurar Vite
 Configurar ESLint
 Configurar Prettier
 Configurar .gitignore
 Estruturar diretórios principais
 Configurar gerenciamento de dependências
🟡 Experiência
 Definir identidade visual definitiva
 Refinar interface principal
 Melhorar responsividade
 Criar sistema de componentes
 Desenvolver microinterações
 Criar animações
 Melhorar acessibilidade
 Otimizar experiência mobile
🟠 Backend
 Consolidar arquitetura do servidor
 Estruturar APIs
 Implementar tratamento de erros
 Melhorar validação de dados
 Implementar autenticação quando necessária
 Melhorar segurança da aplicação
🔵 Dados
 Estruturar banco de dados
 Organizar migrations
 Definir modelos de dados
 Implementar camada de acesso aos dados
 Criar estratégia de backup
 Preparar ambiente de produção
🟣 Produção
 Otimização de build
 Configuração de ambiente de produção
 Deploy
 Monitoramento
 Logs
 Auditoria de performance
 Auditoria de segurança
🔭 Visão futura

O objetivo de longo prazo é transformar Nebulosa em uma experiência completa e tecnicamente madura.

A visão inclui:

          ┌─────────────────────┐
          │      NEBULOSA       │
          └──────────┬──────────┘
                     │
       ┌─────────────┼─────────────┐
       │             │             │
       ▼             ▼             ▼
   EXPERIENCE     PLATFORM      DATA
       │             │             │
       ▼             ▼             ▼
   Interface       Server       Database
   Motion          APIs         Migrations
   UX              Logic        Storage
       │             │             │
       └─────────────┼─────────────┘
                     │
                     ▼
               PRODUCTION
🧩 Organização de responsabilidades

A arquitetura segue uma ideia simples:

                    NEBULOSA
                       │
          ┌────────────┼────────────┐
          │            │            │
          ▼            ▼            ▼
        CLIENT       SERVER        DATA
          │            │            │
          ▼            ▼            ▼
         src/       server/     migrations/
          │            │            │
          └────────────┼────────────┘
                       │
                       ▼
                    SCRIPTS
                       │
                       ▼
                    scripts/

Essa separação permite que cada camada evolua sem transformar o projeto em uma estrutura monolítica difícil de manter.

⚙️ Scripts

Os scripts auxiliares do projeto ficam em:

scripts/

Eles podem ser utilizados para tarefas como:

automação;
preparação do ambiente;
manutenção;
geração de arquivos;
tarefas de desenvolvimento;
processos de build.

O arquivo:

startup.sh

também faz parte da infraestrutura de inicialização do projeto.

🤖 AGENTS.md

O projeto possui um arquivo:

AGENTS.md

Esse arquivo pode conter instruções e convenções específicas utilizadas durante o desenvolvimento assistido por agentes.

Isso ajuda a manter determinados padrões de implementação consistentes.

🛡️ Segurança

Alguns princípios importantes:

nunca commitar .env;
nunca expor API keys;
nunca colocar secrets no frontend;
validar dados recebidos pelo servidor;
manter dependências atualizadas;
revisar permissões;
evitar informações sensíveis nos logs;
utilizar HTTPS em produção.

Se uma credencial for exposta acidentalmente:

revogue a credencial;
gere uma nova;
remova a credencial do código;
verifique o histórico do Git;
revise os ambientes onde ela foi utilizada.
🚀 Deploy

O processo de deploy ainda faz parte da evolução do projeto.

Antes de um deploy de produção, recomenda-se:

bun install
bun run lint
bun run build

Depois disso, a aplicação pode ser publicada utilizando a infraestrutura escolhida para o projeto.

A configuração definitiva de produção será documentada quando o ambiente estiver definido.

📊 Performance

Performance é uma das prioridades do Nebulosa.

Algumas práticas consideradas:

otimização de imagens;
carregamento sob demanda;
redução de JavaScript desnecessário;
code splitting;
controle de dependências;
otimização de assets;
cache;
compressão;
redução de requests;
monitoramento de Core Web Vitals.
♿ Acessibilidade

A evolução do projeto também deve considerar acessibilidade.

Entre os pontos previstos:

navegação por teclado;
contraste adequado;
semântica HTML;
estados de foco;
labels;
suporte a leitores de tela;
redução de movimento quando solicitada pelo usuário;
responsividade.
📱 Responsividade

A experiência deve funcionar em diferentes tamanhos de tela:

Desktop
   │
   ├── Large Desktop
   ├── Desktop
   └── Laptop

Tablet
   │
   ├── Landscape
   └── Portrait

Mobile
   │
   ├── Large Mobile
   └── Small Mobile

A adaptação não deve simplesmente reduzir elementos.

O layout deve ser pensado para cada contexto de uso.

🧪 Estado atual

Nebulosa está em desenvolvimento ativo.

A estrutura inicial do projeto já está organizada, mas funcionalidades, arquitetura e identidade visual ainda podem sofrer mudanças.

Portanto:

APIs podem mudar;
componentes podem ser reorganizados;
migrations podem ser alteradas;
dependências podem mudar;
interfaces podem ser redesenhadas.

Até o lançamento de uma versão estável, mudanças incompatíveis são possíveis.

🤝 Contribuição

Atualmente, o Nebulosa é desenvolvido principalmente por:

Aquiles Gonçalves — Keybachira

Contribuições externas poderão ser formalizadas futuramente.

Caso queira contribuir:

Faça um fork do projeto.
Crie uma branch.
Faça suas alterações.
Execute os testes/verificações disponíveis.
Crie um Pull Request.

Exemplo:

git checkout -b feature/minha-feature

Depois:

git add .
git commit -m "feat: adiciona minha feature"
git push -u origin feature/minha-feature
🐛 Reportando problemas

Ao encontrar um problema, forneça:

descrição do problema;
comportamento esperado;
comportamento atual;
passos para reproduzir;
navegador;
sistema operacional;
logs relevantes;
screenshots quando necessário.

Isso facilita a investigação e correção.

💡 Sugestões

Ideias para novas funcionalidades também são bem-vindas.

Uma boa proposta deve explicar:

Problema

Qual problema precisa ser resolvido?

Solução

Como a funcionalidade poderia resolver esse problema?

Benefício

Por que isso melhora o Nebulosa?

📚 Documentação

A documentação do projeto será expandida conforme novas áreas forem implementadas.

Documentos importantes:

README.md
AGENTS.md

Além disso, a estrutura de código e as migrations devem servir como fonte de documentação técnica.

👤 Autor
<div align="center">
Aquiles Gonçalves
Desenvolvedor Web · Criativo · Tecnólogo

Keybachira

</div>
🌐 Links
Recurso	Link
Repositório	https://github.com/Keybachira/Nebulosa
GitHub	https://github.com/Keybachira
Portfólio	https://aquiles-bachira.vercel.app/
📜 Licença

A licença do projeto ainda não foi definida.

Enquanto uma licença oficial não for adicionada ao repositório, o código não deve ser considerado automaticamente como software de código aberto com permissão de reutilização, modificação ou distribuição.

Uma licença será definida posteriormente.

🌌 Filosofia

Nebulosa não pretende ser apenas mais um projeto.

A ideia é construir algo que possa crescer.

Algo que permita experimentar.

Algo que permita errar, refatorar, testar novamente e chegar a uma solução melhor.

Porque projetos interessantes não nascem perfeitos.

Eles evoluem.

<br /> <div align="center">
✦ NEBULOSA
Build beyond the ordinary.

Código. Design. Experiência. Exploração.

</div> ```
