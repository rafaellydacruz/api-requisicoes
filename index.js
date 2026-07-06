const express = require("express");
const fs = require("fs");
const cors = require("cors")

const app = express();
const port = 3000;

app.use(express.json());
app.use(cors())

   



// POST http://localhost:3000/login
app.post("/login", (req, res) => {
    const {user, senha } = re.body; // 'user' é o e-mail no front-end

    if (!user || !senha) {
        return res.status(400).json({ erro: "E-mail (user) e senha são obrigatórios."});
    } 

    const usuarios = lerUsuarios();
    const usuario = usuarios.find(u => u.email === user);

    if (!usuario || usuario.senha !== senha) {
        return res.status(401).json({ erro: "E-mail ou senha incorretos."});
    }

    // Gera um token para a sessão
    //const token = crypto.randomUUID();
    res.json({ token, mensagem: "login realizado com sucesso"});
});

//finalzao
app.listen(port, () => {
    console.log(`servidor rodando em http://localhost:${port}`)
});
