const express = require('express');
const Transacao = require('../models/Transacao');

const router = express.Router();

function tratarErro(erro, res) {
  if (erro.name === 'ValidationError') {
    const mensagens = Object.values(erro.errors).map((e) => e.message);
    return res.status(400).json({ erro: mensagens.join('; ') });
  }
  if (erro.name === 'CastError') {
    return res.status(400).json({ erro: 'Identificador ou valor inválido' });
  }
  console.error(erro);
  return res.status(500).json({ erro: 'Erro interno do servidor' });
}

router.get('/', async (req, res) => {
  try {
    const filtro = {};
    if (typeof req.query.tipo === 'string' && req.query.tipo) filtro.tipo = req.query.tipo;
    if (typeof req.query.categoria === 'string' && req.query.categoria) filtro.categoria = req.query.categoria;

    const transacoes = await Transacao.find(filtro).sort({ data: -1 });
    res.status(200).json(transacoes);
  } catch (erro) {
    tratarErro(erro, res);
  }
});

router.get('/:id', async (req, res) => {
  try {
    const transacao = await Transacao.findById(req.params.id);
    if (!transacao) return res.status(404).json({ erro: 'Transação não encontrada' });
    res.status(200).json(transacao);
  } catch (erro) {
    tratarErro(erro, res);
  }
});

router.post('/', async (req, res) => {
  try {
    const { tipo, descricao, categoria, valor, data } = req.body;
    const nova = await Transacao.create({ tipo, descricao, categoria, valor, data });
    res.status(201).json(nova);
  } catch (erro) {
    tratarErro(erro, res);
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { tipo, descricao, categoria, valor, data } = req.body;
    const atualizada = await Transacao.findByIdAndUpdate(
      req.params.id,
      { tipo, descricao, categoria, valor, data },
      { new: true, runValidators: true }
    );
    if (!atualizada) return res.status(404).json({ erro: 'Transação não encontrada' });
    res.status(200).json(atualizada);
  } catch (erro) {
    tratarErro(erro, res);
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const removida = await Transacao.findByIdAndDelete(req.params.id);
    if (!removida) return res.status(404).json({ erro: 'Transação não encontrada' });
    res.status(200).json({ mensagem: 'Transação removida com sucesso' });
  } catch (erro) {
    tratarErro(erro, res);
  }
});

module.exports = router;
