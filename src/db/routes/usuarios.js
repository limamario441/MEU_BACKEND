import express from 'express';
import { connection } from '../db/connection.js';

const router = express.Router();

// Rota de cadastro
router.post('/cadastro', async (req, res) => {
  const { nome, email, senha } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({ erro: 'Preencha todos os campos' });
  }

  try {
    // Verifica se o email já existe
    const [usuarioExistente] = await connection.query(
      'SELECT * FROM usuarios WHERE email = ?',
      [email]
    );
    if (usuarioExistente.length > 0) {
      return res.status(400).json({ erro: 'E-mail já cadastrado' });
    }

    // Insere no banco
    await connection.query(
      'INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)',
      [nome, email, senha] // Em produção, use bcrypt para criptografar
    );

    res.status(201).json({ mensagem: 'Usuário cadastrado com sucesso' });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

// Rota de login
router.post('/login', async (req, res) => {
  const { email, senha } = req.body;

  try {
    const [usuario] = await connection.query(
      'SELECT * FROM usuarios WHERE email = ? AND senha = ?',
      [email, senha]
    );

    if (usuario.length === 0) {
      return res.status(401).json({ erro: 'Credenciais inválidas' });
    }

    res.json({ mensagem: 'Login bem-sucedido', usuario: usuario[0] });
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

export default router;
