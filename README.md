# Daily Diet - Web 🥗
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)
![Styled Components](https://img.shields.io/badge/styled--components-DB7093?style=for-the-badge&logo=styled-components&logoColor=white)
![Radix UI](https://img.shields.io/badge/Radix%20UI-161618?style=for-the-badge&logo=radix-ui&logoColor=white)
![React Hook Form](https://img.shields.io/badge/React%20Hook%20Form-EC5990?style=for-the-badge&logo=reacthookform&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3068B7?style=for-the-badge&logo=zod&logoColor=white)
![Axios](https://img.shields.io/badge/axios-671ddf?style=for-the-badge&logo=axios&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

<div align="center">
  <img alt="Daily Diet" src="./.github/Diet.webp" width="100%" />
</div>

## 💻 Sobre o projeto

O **Daily Diet Web** é a interface front-end para gerenciamento de dieta diária. A aplicação permite que o usuário monitore suas refeições, saiba se está dentro ou fora da dieta e acompanhe estatísticas de progresso.

O projeto foi desenvolvido utilizando **React** com **TypeScript**, focando em performance, acessibilidade e validação de dados.

---
📸 Layout
<img src="./.github/dashboard.png" width="550">
<img src="./.github/modal.png" width="200">
<img src="./.github/init.png" width="200">


## ⚙️ Funcionalidades

- [x] **Dashboard Geral:** Visualização das refeições agrupadas por dia.
- [x] **Métricas:** Resumo estatístico (total de refeições, melhor sequência, refeições dentro/fora da dieta).
- [x] **CRUD de Refeições:**
  - Criar nova refeição (com data, hora e status).
  - Editar refeição existente.
  - Excluir refeição.
  - Visualizar detalhes.
- [x] **Validação de Formulários:** Feedback visual de erros utilizando Zod.
- [x] **Design Responsivo:** Layout adaptável para desktop.

---

## 🛠 Tecnologias

As seguintes ferramentas foram usadas na construção do projeto:

- **[React](https://reactjs.org/)** (Vite)
- **[TypeScript](https://www.typescriptlang.org/)**
- **[Styled Components](https://styled-components.com/)** (Estilização)
- **[Radix UI](https://www.radix-ui.com/)** (Modais e acessibilidade)
- **[React Hook Form](https://react-hook-form.com/)** (Gerenciamento de formulários)
- **[Zod](https://zod.dev/)** (Validação de schemas)
- **[Axios](https://axios-http.com/)** (Consumo de API)
- **[Phosphor Icons](https://phosphoricons.com/)** (Ícones)
- **[Date-fns](https://date-fns.org/)** (Manipulação de datas)

---

## 🚀 Como executar o projeto

### Pré-requisitos

Antes de começar, você precisará ter instalado em sua máquina:
- [Git](https://git-scm.com)
- [Node.js](https://nodejs.org/en/) (versão 18 ou superior)

Além disso, é necessário que o **Backend** esteja rodando (seja localmente ou no Render).

### 🎲 Rodando a aplicação

```bash
# Clone este repositório
$ git clone <https://github.com/Alicia-Alexia/daily-diet-web.git>

# Acesse a pasta do projeto no terminal/cmd
$ cd diet-web

# Instale as dependências
$ npm install

# Execute a aplicação em modo de desenvolvimento
$ npm run dev

# A aplicação será aberta na porta:5173 - acesse http://localhost:5173