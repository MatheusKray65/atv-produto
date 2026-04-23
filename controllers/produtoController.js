// controllers/produtoController.js
const produtoModel = require('../models/produtoModel'); 

// 1. READ (GET /produtos) - Buscar todos 
exports.getProdutos = async (req, res) => { 
  try { 
    const produtos = await produtoModel.findAll(); 
    res.json(produtos);  
  } catch (err) { 
    console.error('Erro ao buscar produtos:', err); 
    res.status(500).json({ error: 'Erro interno ao buscar produtos' }); 
  } 
}; 

// 1.1 READ (GET /produtos/buscar?tipo=nome&valor=...) - Buscar por nome ou id
exports.searchProdutos = async (req, res) => {
  const { tipo, valor } = req.query;

  if (!tipo || !valor) {
    return res.status(400).json({ error: 'Parâmetros tipo e valor são obrigatórios.' });
  }

  if (tipo !== 'nome' && tipo !== 'id') {
    return res.status(400).json({ error: 'Tipo deve ser "nome" ou "id".' });
  }

  try {
    let produtos;
    if (tipo === 'nome') {
      produtos = await produtoModel.findByName(valor);
    } else {
      produtos = await produtoModel.findById(parseInt(valor));
    }
    res.json(produtos);
  } catch (err) {
    console.error('Erro ao buscar produtos:', err);
    res.status(500).json({ error: 'Erro interno ao buscar produtos' });
  }
}; 

// 2. CREATE (POST /produtos) - Criar novo 
exports.createProduto = async (req, res) => { 
    // Extraímos os campos do corpo da requisição
    const { nome, preco, categoria, modelo, fabricante, estoque, local } = req.body;  
     
    // Validação: Todos os campos são obrigatórios para o cadastro
    if (!nome || !preco || !categoria || !modelo || !fabricante || !estoque || !local) { 
        return res.status(400).json({ error: 'Todos os campos (nome, preco, categoria, modelo, fabricante, estoque, local) são obrigatórios.' }); 
    } 

    try { 
        // Passamos os campos para o Model
        const newProduto = await produtoModel.create(nome, preco, categoria, modelo, fabricante, estoque, local); 
        res.status(201).json(newProduto);  
    } catch (err) { 
        console.error('Erro ao criar produto:', err); 
        res.status(500).json({ error: 'Erro interno ao criar produto' }); 
    } 
}; 

// 3. UPDATE (PUT /produtos/:id) - Atualizar existente 
exports.updateProduto = async (req, res) => { 
    const id = req.params.id; // Captura ID da URL 
    const { nome, preco, categoria, modelo, fabricante, estoque, local } = req.body; // Captura os novos dados
     
    // Validação mínima
    if (!nome || !preco || !categoria || !modelo || !fabricante || !estoque || !local) { 
        return res.status(400).json({ error: 'Todos os campos são necessários para atualização.' }); 
    } 

    try { 
        // Passamos o ID e os novos campos para o Model
        const updatedProduto = await produtoModel.update(id, nome, preco, categoria, modelo, fabricante, estoque, local); 
         
        if (!updatedProduto) { 
            return res.status(404).json({ error: 'Produto não encontrado.' }); 
        } 

        res.json(updatedProduto);  
    } catch (err) { 
        console.error('Erro ao atualizar produto:', err); 
        res.status(500).json({ error: 'Erro interno ao atualizar produto' }); 
    } 
}; 

// 4. DELETE (DELETE /produtos/:id) - Remover existente 
exports.deleteProduto = async (req, res) => {
    const { id } = req.params;

    try {
        const deletedProduto = await produtoModel.delete(id);
        
        if (!deletedProduto) {
            return res.status(404).json({ error: 'Produto não encontrado para exclusão.' });
        }
        
        // Retornamos o produto deletado ou apenas uma mensagem de sucesso
        res.json({ message: 'Produto removido com sucesso', produto: deletedProduto });
    } catch (err) {
        console.error('Erro ao deletar produto:', err);
        res.status(500).json({ error: 'Erro interno ao deletar produto' });
    }
};