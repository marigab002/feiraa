import express from 'express';

const app = express();
app.use(express.json());

const users = [];

app.get('/usuarios', (req, res) => {
  res.json(users);
});

app.post('/usuarios', (req, res) => {
  console.log(req.body);
  users.push(req.body);
  res.status(201).json({ message: 'Usuário adicionado!' });
});


app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});
