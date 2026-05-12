const express = require('express')
const app = express()
const port = 3000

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
        lista = '<p>Nenhum feedback cadastrado.</p>'
    } else {
        feedbacks.forEach(fb => {
            lista += `<p><strong>${fb.nome}:</strong> ${fb.comentario}
                <form action="/feedbacks/remover" method="post" style="display:inline">
                    <input type="hidden" name="id" value="${fb.id}">
                    <button type="submit">Remover</button>
                </form>
            </p>`
        })
    }

    res.send(`<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <h1>Lista de Feedbacks</h1>
    <p>Total: ${feedbacks.length}</p>
    ${lista}
    <br>
    <a href="/">Voltar</a>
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
