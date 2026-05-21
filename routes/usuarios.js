const express = require('express')
const router = express.Router()

const Usuario = require('../models/Usuario')


// CRIAR USUÁRIO
router.post('/', async (req, res) => {
    try {

        const { nome, email, idade } = req.body

        if (!nome || !email || !idade) {
            return res.status(400).json({
                erro: 'Preencha todos os campos'
            })
        }

        const novoUsuario = new Usuario({
            nome,
            email,
            idade
        })

        await novoUsuario.save()

        res.status(201).json(novoUsuario)

    } catch (erro) {
        res.status(500).json({
            erro: erro.message
        })
    }
})


// LISTAR USUÁRIOS
router.get('/', async (req, res) => {
    try {

        const usuarios = await Usuario.find()

        res.json(usuarios)

    } catch (erro) {
        res.status(500).json({
            erro: erro.message
        })
    }
})


// DELETAR
router.delete('/:id', async (req, res) => {
    try {

        await Usuario.findByIdAndDelete(req.params.id)

        res.json({
            mensagem: 'Usuário deletado'
        })

    } catch (erro) {
        res.status(500).json({
            erro: erro.message
        })
    }
})

module.exports = router