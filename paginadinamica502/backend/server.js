const express = require('express');
const cors = require('cors');
const path = require('path');
const articulosRoutes = require('./routes/articulos');
const fabricantesRoutes = require('./routes/fabricantes');

const app = express();
app.use(cors());
app.use(express.json());

// Rutas de tu API
app.use('/api/articulos', articulosRoutes);
app.use('/api/fabricantes', fabricantesRoutes);

// Servir los archivos compilados de Vite (carpeta dist)
app.use(express.static(path.join(__dirname, '../frontend/dist')));

// Cualquier otra ruta devuelve el index.html de React/Vite
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
