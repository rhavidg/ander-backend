const express = require('express');
const Produto = require('../models/produtos');

const router = express.Router();

// GET TODOS
router.get('/produtos', async (req, res) => {
  try {
    const produtos = await Produto.find().sort({ _id: 1 }).lean();
    return res.status(200).json(produtos);
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao buscar produtos' });
  }
});

// GET POR ID
router.get('/produtos/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const produto = await Produto.findById(id).lean();

    if (!produto) return res.status(404).json({ error: 'Produto não encontrado' });

    return res.status(200).json(produto);
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao buscar produto' });
  }
});

// CRIAR
router.post('/produtos', async (req, res) => {
  try {
    const data = {
      ...req.body,
      valorVenda: Number(req.body.valorVenda),
      valorCusto: Number(req.body.valorCusto),
      quantidade: Number(req.body.quantidade),
      imagem: req.body.imagem || null,
    };

    const produto = new Produto(data);
    await produto.save();

    return res.status(201).json(produto);
  } catch (err) {
    console.error('ERRO AO CRIAR PRODUTO:', err);
    return res.status(500).json({ error: 'Erro ao criar produto' });
  }
});

// UPDATE POR ID (PUT)
router.put('/produtos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { descricao, valorVenda, valorCusto, quantidade, categoria, imagem } = req.body;

    const data = {
      descricao,
      valorVenda: Number(valorVenda),
      valorCusto: Number(valorCusto),
      quantidade: Number(quantidade),
      categoria,
      imagem,
    };

    const updated = await Produto.findByIdAndUpdate(id, data, {
      new: true,
      overwrite: true,
    }).lean();

    if (!updated) {
      return res.status(404).json({
        error: 'Produto não encontrado',
      });
    }

    return res.status(200).json(updated);
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      error: 'Erro ao atualizar produto',
    });
  }
});

// DELETE
router.delete('/produtos/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    await Produto.findByIdAndDelete(id);

    return res.status(200).json({ message: 'Produto deletado com sucesso' });
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao deletar produto' });
  }
});

module.exports = (app) => app.use('/api', router);
