const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'API Rest Funcionando exitosamente' });
});

//Initialize the server
app.listen(port, () => {
  console.log(`Servidor en http://localhost:${port}`);
});
