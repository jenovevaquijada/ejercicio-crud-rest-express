const express = require('express');
const fs = require('fs/promises');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_PATH = path.join(__dirname, 'catalogo.json');

app.use(express.json());

async function leerCatalogo() {
  try {
    const raw = await fs.readFile(DATA_PATH, 'utf8');
    return JSON.parse(raw);
  } catch (e) {
    if (e.code === 'ENOENT') {
      await fs.writeFile(DATA_PATH, '[]');
      return [];
    }
    throw e;
  }
}
async function escribirCatalogo(data) {
  await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2));
}

// GET /libros
app.get('/libros', async (req, res) => {
    try {
        const libros = await leerCatalogo();
        res.status(200).json({ ok: true, data: libros });
    } catch (error) {
        res.status(500).json({ ok: false, mensaje: "Error al leer el catálogo" });
    }
});

// POST /libros  { titulo, autor, anio }
app.post('/libros', async (req, res) => {
    const { titulo, autor, anio } = req.body;

    if (!titulo || !autor || !anio) {
        return res.status(400).json({ ok: false, mensaje: "Faltan campos obligatorios" });
    }

    const libros = await leerCatalogo();
    
    const nuevoId = libros.length > 0 ? Math.max(...libros.map(l => l.id)) + 1 : 1;
    
    const nuevoLibro = { id: nuevoId, titulo, autor, anio };
    libros.push(nuevoLibro);

    await escribirCatalogo(libros);
    res.status(201).json({ ok: true, data: nuevoLibro });
});

// PUT /libros/:id
app.put('/libros/:id', async (req, res) => {
    const id = Number(req.params.id);
    const { titulo, autor, anio } = req.body;

    try {
        const libros = await leerCatalogo();
        const indice = libros.findIndex(l => l.id === id);

        if (indice === -1) {
            return res.status(404).json({ ok: false, mensaje: "Libro no encontrado" });
        }

        libros[indice] = { id, titulo, autor, anio };
        
        await escribirCatalogo(libros);
        res.status(200).json({ ok: true, data: libros[indice] });
    } catch (error) {
        res.status(500).json({ ok: false, mensaje: "Error al actualizar" });
    }
});

// DELETE /libros/:id
app.delete('/libros/:id', async (req, res) => {
    const id = Number(req.params.id);

    try {
        const libros = await leerCatalogo();
        const libroExiste = libros.some(l => l.id === id);

        if (!libroExiste) {
            return res.status(404).json({ ok: false, mensaje: "No se puede eliminar: ID no existe" });
        }

        const librosFiltrados = libros.filter(l => l.id !== id);
        
        await escribirCatalogo(librosFiltrados);
        res.status(200).json({ ok: true, mensaje: `Libro con ID ${id} eliminado correctamente` });
    } catch (error) {
        res.status(500).json({ ok: false, mensaje: "Error al eliminar" });
    }
});

app.listen(PORT, () => console.log(`API escuchando en http://localhost:${PORT}`));