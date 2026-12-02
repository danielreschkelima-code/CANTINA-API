const express = require('express');

const app = express();
const PORTA = 3000;

app.use(express.json());
app.use(express.static('public'));

const lanches = [
    {id: 1, nome: 'Pão de queijo', categoria: 'Salgado', preco: 4.5},
    {id: 2, nome: 'Suco de laranja', categoria: 'Bebida', preco: 6},
    {id: 3, nome: 'Bolo de cenoura', categoria: 'Doce', preco: 5.25},
    {id: 4, nome: 'Misto quente', categoria: 'Salgado', preco: 8.9},
];

app.get('/api/lanches', (req, res) => {
    res.json(lanches);
});

app.get('/api/lanches/:id', (req, res) => {
    const id = Number(req.params.id);
    const lanche = lanches.find((p) => p.id === id);

    if(!lanche){
        return res.status(404).json({erro: 'Lanche não encontrado.'});
    }

    res.json(lanche);
});

app.post('/api/lanches', (req, res) => {
    const { nome, categoria, preco } = req.body;

    if(!nome || !categoria || !preco){
        return res.status(400).json({erro: 'Informe nome, categoria e preço.'});
    }

    if(isNaN(Number(preco)) || Number (preco) <= 0){
        return res.status(400).json({erro: 'O preço deve ser um número maior que zero.'});
    };

    const novo = { id: lanches.length + 1, nome: nome, categoria: categoria, preco: Number(preco)};
    lanches.push(novo);
    res.status(201).json(novo);
});

app.listen(PORTA, () =>{
    console.log(`Servidor rodando em http://localhost:${PORTA}`);
});