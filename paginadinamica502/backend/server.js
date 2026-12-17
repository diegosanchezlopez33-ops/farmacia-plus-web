const express = require('express');
const cors = require('cors');
const articulosRoutes = require('./routes/articulos');
const fabricantesRoutes = require('./routes/fabricantes');

const app = express();
app.use(cors());
app.use(express.json());

// Rutas de tu API
app.use('/api/articulos', articulosRoutes);
app.use('/api/fabricantes', fabricantesRoutes);

app.listen(3001, () => {
  console.log('Servidor corriendo en http://localhost:3001');
});
