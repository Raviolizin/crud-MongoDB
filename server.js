const express = require('express')
const cors = require('cors')

const conectarBanco = require('./database')
const usuariosRoutes = require('./routes/usuarios')

const app = express()

app.use(cors())
app.use(express.json())

conectarBanco()

app.use('/usuarios', usuariosRoutes)

app.get('/', (req, res) => {
    res.send('API funcionando!')
})

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000')
})