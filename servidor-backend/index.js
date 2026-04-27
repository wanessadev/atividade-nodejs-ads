const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Configurações para ler JSON e permitir acesso do front-end [cite: 20, 21]
app.use(express.json());
app.use(cors());

// Banco de dados em memória [cite: 85, 122]
let produtos = [
    { id: 1, nome: 'Caderno', preco: 15 },
    { id: 2, nome: 'Caneta', preco: 3 }
];

// Rota para listar todos os produtos (Read) [cite: 94, 127]
app.get('/produtos', (req, res) => {
    res.json(produtos);
});

// Rota para buscar um produto específico (Read) [cite: 98, 127]
app.get('/produtos/:id', (req, res) => {
    const id = Number(req.params.id); 
    const produto = produtos.find(p => p.id === id); 
    if (!produto) return res.status(404).json({ erro: 'Produto não encontrado' }); 
    res.json(produto); 
});
// Rota para cadastrar novo produto (Create) [cite: 106, 133]
app.post('/produtos', (req, res) => {
    const novo = req.body; 
    novo.id = produtos.length > 0 ? Math.max(...produtos.map(p => p.id)) + 1 : 1; 
    produtos.push(novo); 
    res.status(201).json(novo); 
});

// Rota para deletar produto (Delete) [cite: 145]
app.delete('/produtos/:id', (req, res) => {
    const id = Number(req.params.id); 
    produtos = produtos.filter(p => p.id !== id); 
    res.status(204).send(); 
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`); 
});