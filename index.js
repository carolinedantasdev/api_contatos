// Importar Express
const express = require("express");

// Criar o objeto app (responsável por gerenciar a API)
const app = express();

// Aceitar as informações 
app.use(express.json());

// Banco de dados fake e auto incremento
let contatos = [];
let idGenerator = 1;

// Rotas
app.get("/contatos", (req, res) => {
    res.json(contatos);
});

app.get("/contatos/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const contato = contatos.find(contato => contato.id === id);

    if (!contato) {
        return res.status(404).json({ message: "Contato não encontrado" });
    }

    res.json(contato);
});

app.post("/contatos", (req, res) => {
    // Extrair as propriedades da requisição
    const { nome, email, telefone, nascimento, cep, bairro, logradouro, numero, estado, cidade } = req.body;

    const contato = {
        id: idGenerator++,
        nome,
        email,
        telefone,
        nascimento,
        cep,
        bairro,
        logradouro,
        numero,
        estado,
        cidade
    };
    contatos.push(contato);
    
    res.json(contato);
});

app.delete("/contatos/:id", (req, res) => {
    // Obter o id da rota
    const id = parseInt(req.params.id);

    //Filtrar todos os contatos com o id diferente do id recebido
    contatos = contatos.filter(contato => contato.id !== id);

    // Retorno
    res.json({ message: "Contato removido com sucesso" });
});

app.put("/contatos/:id", (req, res) => {
    // Obter o id da rota
    const id = parseInt(req.params.id);

    // Encontrar o índice do contato
    const index = contatos.findIndex(contato => contato.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Contato não encontrado" });
    }

    // Extrair as propriedades da requisição
    const { nome, email, telefone, nascimento, cep, bairro, logradouro, numero, estado, cidade } = req.body;

    // Atualizar o contato mantendo o id original
    contatos[index] = {
        ...contatos[index],
        nome,
        email,
        telefone,
        nascimento,
        cep,
        bairro,
        logradouro,
        numero,
        estado,
        cidade
    };

    res.json(contatos[index]);
});

// Servidor
app.listen(3000);
