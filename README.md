<div align="center">

# 💬 FeedbackHub
</div>

---

## Sobre o Projeto

O **FeedbackHub** é um sistema que permite aos usuários enviarem suas opiniões de forma rápida e simples. Os feedbacks são armazenados em memória durante a execução do servidor, demonstrando conceitos de **CRUD** (Create, Read, Delete) e arquitetura **cliente-servidor**.

> ⚠️ **Nota:** Como os dados ficam apenas em memória, todos os feedbacks são perdidos ao reiniciar o servidor.

---

## Funcionalidades

- ✅ Enviar feedbacks com nome e comentário
- ✅ Listar todos os feedbacks recebidos
- ✅ Remover feedbacks individualmente
- ✅ Contador de feedbacks em tempo real
- ✅ Design moderno com glassmorphism e animações
- ✅ Navbar com efeito de scroll
- ✅ Layout responsivo
- ✅ Página "Sobre" com informações do projeto


---

## Como Executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado (versão 14 ou superior)
- [Git](https://git-scm.com/) (opcional, para clonar o repositório)

### Instalação

```bash
# Clone o repositório
git clone https://github.com/Annascimento8/Sistema-de-Coleta-de-Feedbacks.git

# Acesse a pasta do projeto
cd Sistema-de-Coleta-de-Feedbacks

# Instale as dependências
npm install
```

### Execução

```bash
# Inicie o servidor
npm start
```

Acesse no navegador: **[http://localhost:8000](http://localhost:8000)**

---

## Estrutura do Projeto

```
Sistema-de-Coleta-de-Feedbacks/
│
├── public/                  # Arquivos estáticos
│   ├── index.html           # Página inicial com formulário
│   ├── sobre.html           # Página "Sobre o Projeto"
│   └── style.css            # Estilos da aplicação
│
├── screenshots/             # Screenshots para o README
│   ├── homepage.png
│   ├── feedbacks_lista.png
│   └── sobre.png
│
├── server.js                # Servidor Express com rotas
├── package.json             # Configuração do projeto e dependências
├── package-lock.json        # Lock das dependências
├── .gitignore               # Arquivos ignorados pelo Git
└── README.md                # Documentação do projeto
```

---

## Rotas da API

| Método | Rota | Descrição |
|:------:|------|-----------|
| `GET` | `/` | Página inicial com formulário de feedback |
| `GET` | `/sobre` | Página com informações sobre o projeto |
| `POST` | `/feedbacks/enviar` | Recebe e armazena um novo feedback |
| `GET` | `/feedbacks/lista` | Lista todos os feedbacks cadastrados |
| `POST` | `/feedbacks/remover` | Remove um feedback pelo ID |

---

## Tecnologias

| Tecnologia | Uso |
|------------|-----|
| **Node.js** | Ambiente de execução JavaScript no servidor |
| **Express.js 5** | Framework web para criação de rotas e servidor |
| **HTML5** | Estrutura e semântica das páginas |
| **CSS3** | Estilização com glassmorphism, gradientes e animações |
| **JavaScript** | Interatividade no frontend (scroll, ripple, observers) |
| **Google Fonts** | Tipografia (Inter e Playfair Display) |

---

## Como Funciona

1. O usuário acessa a **página inicial** e preenche o formulário com nome e comentário
2. Ao enviar, o feedback é **armazenado em um array** no servidor com um ID único
3. O usuário é **redirecionado** automaticamente para a lista de feedbacks
4. Na lista, cada feedback exibe o autor, comentário e botão **"Remover"**
5. Ao remover, o feedback é excluído do array e a lista é atualizada

---

##  Autora

**Anna Beatriz** — Estudante de Engenharia de Software

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Annascimento8)

---

<div align="center">

Feito por Anna Beatriz — 2026

</div>
