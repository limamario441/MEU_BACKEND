import express from 'express';
import usuariosRoutes from './routes/usuarios.js';


const app = express();
app.use(express.json());

// Rotas
app.use('/usuarios', usuariosRoutes);

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000 🚀');
});
