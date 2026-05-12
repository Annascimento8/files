#  Sistema de Feedbacks — Express.js

Aplicação simples de coleta de feedbacks de alunos desenvolvida com **Node.js** e **Express.js**, sem banco de dados. Os dados são mantidos em memória durante a execução do servidor.

---

##  Como executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado (versão 14 ou superior)

### Instalação

```bash
# Clone ou baixe o projeto e acesse a pasta
cd nome-da-pasta

# Instale as dependências
npm install express
```

### Execução

```bash
node server.js
```

Acesse no navegador: [http://localhost:3000](http://localhost:3000)

---

##  Estrutura do projeto

```
/
├── public/
│   ├── index.html      # Página principal com formulário
│   ├── sobre.html      # Página "Sobre"
│   └── style.css       # Estilização da aplicação
└── server.js           # Servidor Express com todas as rotas
```

---

##  Rotas

| Método | Rota                  | Descrição                                      |
|--------|-----------------------|------------------------------------------------|
| GET    | `/`                   | Página inicial com formulário de feedback      |
| GET    | `/sobre`              | Página "Sobre"                                 |
| POST   | `/feedbacks/enviar`   | Recebe e armazena o feedback em memória        |
| GET    | `/feedbacks/lista`    | Lista todos os feedbacks cadastrados           |
| POST   | `/feedbacks/remover`  | Remove um feedback pelo ID                     |

---

##  Funcionamento

1. O usuário acessa a **página inicial** e preenche seu nome e comentário.
2. Ao enviar, o feedback é **armazenado em um array** no servidor com um ID único e incremental.
3. O usuário é **redirecionado** automaticamente para a lista de feedbacks.
4. Na lista, cada feedback exibe o nome do autor, o comentário e um botão **"Remover"**.
5. Ao remover, o feedback é excluído do array e a lista é atualizada.

> ⚠️ Como os dados ficam apenas em memória, **todos os feedbacks são perdidos ao reiniciar o servidor**.

---

##  Tecnologias utilizadas

- [Node.js](https://nodejs.org/)
- [Express.js](https://expressjs.com/)
- HTML5 + CSS3
- Google Fonts 
