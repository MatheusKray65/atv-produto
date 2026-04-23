// models/produtoModel.js 
const pool = require('../db'); 

// 1. GET (Listar todos)
exports.findAll = async () => { 
    const text = 'SELECT id, nome, preco, categoria, modelo, fabricante, estoque, local FROM produtos ORDER BY id'; 
    const result = await pool.query(text); 
    return result.rows;  
};

// 1.1 GET (Buscar por nome)
exports.findByName = async (nome) => {
    const text = 'SELECT id, nome, preco, categoria, modelo, fabricante, estoque, local FROM produtos WHERE LOWER(nome) LIKE LOWER($1) ORDER BY id';
    const values = [`%${nome}%`];
    const result = await pool.query(text, values);
    return result.rows;
};

// 1.2 GET (Buscar por id)
exports.findById = async (id) => {
    const text = 'SELECT id, nome, preco, categoria, modelo, fabricante, estoque, local FROM produtos WHERE id = $1';
    const values = [id];
    const result = await pool.query(text, values);
    return result.rows[0]; // Retorna apenas o objeto do produto
};

// 2. POST (Criar novo)
exports.create = async (nome, preco, categoria, modelo, fabricante, estoque, local) => { 
    const text = `
        INSERT INTO produtos(nome, preco, categoria, modelo, fabricante, estoque, local) 
        VALUES($1, $2, $3, $4, $5, $6, $7) 
        RETURNING *`; 
    const values = [nome, preco, categoria, modelo, fabricante, estoque, local];  
    const result = await pool.query(text, values); 
    return result.rows[0]; 
};

// 3. PUT (Atualizar existente)
exports.update = async (id, nome, preco, categoria, modelo, fabricante, estoque, local) => {
    const text = `
        UPDATE produtos 
        SET nome = $1, preco = $2, categoria = $3, modelo = $4, fabricante = $5, estoque = $6, local = $7 
        WHERE id = $8 
        RETURNING *`;
    const values = [nome, preco, categoria, modelo, fabricante, estoque, local, id];
    const result = await pool.query(text, values);
    return result.rows[0]; // Retorna o registro atualizado ou undefined se não achar o ID
};

// 4. DELETE (Remover registro)
exports.delete = async (id) => {
    const text = 'DELETE FROM produtos WHERE id = $1 RETURNING *';
    const values = [id];
    const result = await pool.query(text, values);
    return result.rows[0]; 
};