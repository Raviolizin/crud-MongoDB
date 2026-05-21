const mongoose = require('mongoose')

async function conectarBanco() {
    try {
        await mongoose.connect('mongodb+srv://Rafa:991711@cluster0.hpxkboi.mongodb.net/meuCrud?retryWrites=true&w=majority&appName=Cluster0')

        console.log('MongoDB conectado!')
    } catch (erro) {
        console.log('Erro ao conectar')
        console.log(erro)
    }
}

module.exports = conectarBanco