const express = require('express')
const fs = require('fs') // Módulo nativo d Node para ler e escrever arquivos

const app = express()

//Middleware essencial: diz ao Express para entender quando enviarmos dados em formato JSON

app.use(express.json())

//Nossa primeira rota de teste
app.get('/', (req, res) => {
    res.send('API de Alunos rodando com sucesso!')
})
//Rota para listar todos os alunos 
app.get('/alunos', (req, res) => {

    //1. Lemos o arquivo alunos.json do disco rígido como texto puro
     
    fs.readFile('alunos.json', 'utf-8', (err, dados) => {
        if (err)  return res.status(500).json({ erro: 'Erro ao ler a base de dados.' })
            res.json(JSON.parse(dados))
        })
    })

    //Rota para buscar um aluno pelo ID
    app.get ('/alunos/:id', (req, res) => {
        const idBuscado = req.params.id // Pega o ID enviado na URL (ex: /alunos/2)

        fs.readFile('alunos.json', 'utf-8', (err, dados) => {
            if (err) return res.status(500).json({erro: 'Erro no servidor.'})
        })
    })




    //Liga o servidor na porta 3000
app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000')
})