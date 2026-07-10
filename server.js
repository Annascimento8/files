const express = require('express')
const app = express()
const port = 8000

const feedbacks = []
let proximoId = 1

//ver a URL sendo recebida do formulário
app.use(express.urlencoded({extended: true}));

//informar que os arquivos estáticos(html, css, js e img) estão na pasta public
app.use(express.static('public'));

//rotas
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html')
})

app.get('/sobre', (req, res) => {
    res.sendFile(__dirname + '/public/sobre.html')
})

app.post('/feedbacks/enviar', (req, res) => {
    const {nome, comentario} = req.body
    feedbacks.push({ id: proximoId++, nome, comentario })
    res.redirect('/feedbacks/lista')
})

app.get('/feedbacks/lista', (req, res) => {
    let lista = ''

    if(feedbacks.length === 0){
        lista = `<div class="empty-state">
            <i class='bx bx-message-square-x'></i>
            <p>Nenhum feedback cadastrado ainda.</p>
        </div>`
    } else {
        feedbacks.forEach(fb => {
            lista += `<div class="feedback-item">
                <div>
                    <div class="feedback-item__name"><i class='bx bx-user'></i> ${fb.nome}</div>
                    <div class="feedback-item__text">${fb.comentario}</div>
                </div>
                <form action="/feedbacks/remover" method="post">
                    <input type="hidden" name="id" value="${fb.id}">
                    <button type="submit" class="feedback-item__remove"><i class='bx bx-trash'></i> Remover</button>
                </form>
            </div>`
        })
    }

    res.send(`<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Lista de Feedbacks — FeedbackHub">
    <title>Feedbacks — FeedbackHub</title>
    <link rel="stylesheet" href="/style.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,600;1,400&display=swap" rel="stylesheet">
    <link href='https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css' rel='stylesheet'>
</head>
<body>
    <div class="bg-orb bg-orb--1"></div>
    <div class="bg-orb bg-orb--2"></div>
    <div class="bg-orb bg-orb--3"></div>

    <nav class="navbar" id="navbar">
        <a href="/" class="navbar__logo">
            <i class='bx bxs-message-rounded-dots'></i>
            <span>FeedbackHub</span>
        </a>
        <div class="navbar__links">
            <a href="/" class="navbar__link">
                <i class='bx bx-home-alt'></i> Início
            </a>
            <a href="/feedbacks/lista" class="navbar__link navbar__link--active">
                <i class='bx bx-list-ul'></i> Feedbacks
            </a>
            <a href="/sobre" class="navbar__link">
                <i class='bx bx-info-circle'></i> Sobre
            </a>
        </div>
    </nav>

    <main class="page-list">
        <div class="page-list__header">
            <h1 class="page-list__title">Feedbacks Recebidos</h1>
            <p class="page-list__count"><i class='bx bx-message-square-detail'></i> Total: ${feedbacks.length} feedback${feedbacks.length !== 1 ? 's' : ''}</p>
        </div>
        ${lista}
        <a href="/" class="back-link">
            <i class='bx bx-left-arrow-alt'></i> Voltar ao Início
        </a>
    </main>

    <footer class="footer">
        <div class="footer__content">
            <p>&copy; 2026 FeedbackHub — Anna Beatriz</p>
            <p class="footer__tech">Desenvolvido com Node.js, Express, HTML5 & CSS3</p>
        </div>
    </footer>

    <script>
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('navbar--scrolled');
            } else {
                navbar.classList.remove('navbar--scrolled');
            }
        });
    </script>
</body>
</html>`)
})

app.post('/feedbacks/remover', (req, res) => {
    const id = parseInt(req.body.id)
    const index = feedbacks.findIndex(fb => fb.id === id)
    if(index !== -1){
        feedbacks.splice(index, 1)
    }
    res.redirect('/feedbacks/lista')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
