// routes/produtoRoutes.js 
const express = require('express'); 
const router = express.Router(); 
const produtoController = require('../controllers/produtoController'); 

// Lista todos os produtos
router.get('/', produtoController.getProdutos); 

// Busca produtos por nome ou id
router.get('/buscar', produtoController.searchProdutos); 
 
// Cria um novo produto (espera nome, descricao, preco, quantidade no body)
router.post('/', produtoController.createProduto); 
 
// Atualiza um produto pelo ID (espera nome, descricao, preco, quantidade no body)
router.put('/:id', produtoController.updateProduto); 
 
// Remove um produto pelo ID
router.delete('/:id', produtoController.deleteProduto); 
 
module.exports = router;