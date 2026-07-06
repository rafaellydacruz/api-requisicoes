const express = require("express");
const fs = require("fs");
const cors = require("cors");
const path = require('path')

const app = express();
const port = 3000;

app.use(express.json());
app.use(cors())

   
const clientesFile = path.join(__dirname, "clientes.json");

function salvarClientes(clientes) {
    fs.writeFileSync(clientesFile, JSON.stringify(clientes, null, 2), "utf8")
}

function lerClientes() {
    if (!fs.existsSync(clientesFile)) {
        return [];
    }

    const dados = fs.readFileSync(clientesFile, "utf-8")

    try {
        return JSON.parse(dados) || [];
    }

    catch (e) {
        return []
    }
}


app.post("/clientes", (req, res) => {
    const { nome, cpf, cep, rua, cidade, estado, numero } = req.body;
    console.log(nome,cep,cpf)
    if (!nome || !cpf || !cep) {
        return res.status(404).json({ erro: "Dados incompletos" })
    }
    const clientes = lerClientes();
    if (clientes.some(c => c.cpf == cpf)) {
        return res.status(400).json({ erro: "Cliente já cadastrado" })
    }
    const novoCliente = { nome, cpf, cep, rua, cidade, estado, numero };
    clientes.push(novoCliente);
    salvarClientes(clientes);
    return res.status(201).json({ mensagem: "Cliente cadastrado com sucesso" })
})



// POST http://localhost:3000/login
app.post("/login", (req, res) => {
    const {email, senha } = req.body; // 'user' é o e-mail no front-end

    if (!email || !senha) {
        return res.status(400).json({ erro: "E-mail (user) e senha são obrigatórios."});
    } 

    const usuarios = lerUsuarios();
    const usuario = usuarios.find(u => u.email === email&& u.senha === senha);

    if (!usuario || usuario.senha !== senha) {
        return res.status(401).json({ erro: "E-mail ou senha incorretos."});
    }

    // Gera um token para a sessão
    //const token = crypto.randomUUID();
    res.json({ token:"123456", mensagem: "login realizado com sucesso"});
});

const usuarioFile = path.join(__dirname, "usuario.json");

function salvarUsuario(usuario) {
    fs.writeFileSync(usuarioFile, JSON.stringify(usuario, null, 2), "utf8")
}

function lerUsuarios() {
    if (!fs.existsSync(usuarioFile)) {
        return [];
    }

    const dados = fs.readFileSync(usuarioFile, "utf-8")

    try {
        return JSON.parse(dados) || [];
    }

    catch (e) {
        return []
    }
}


app.post("/usuario", (req, res) => {
    const { nome, email, senha } = req.body;
    console.log(nome,email,senha)
    if (!nome || !email || !senha) {
        return res.status(404).json({ erro: "Dados incompletos" })
    }
    const usuario = lerUsuario();
    if (usuario.some(c => c.senha == senha)) {
        return res.status(400).json({ erro: "Usuário já cadastrado" })
    }
    const novoUsuario = { nome, email, senha };
    usuario.push(novoUsuario);
    salvarUsuario(usuario);
    return res.status(201).json({ mensagem: "Usuário logado com sucesso" })
})




//finalzao
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`)
})





