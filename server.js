import express from "express";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();

app.use(express.json());

// RUTAS AUTORES
app.get("/api/autores", async (req, res) => {
  try {
    const autores = await prisma.autor.findMany();
    res.json(autores);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener autores" });
  }
});

app.get("/api/autores/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const autor = await prisma.autor.findUnique({
      where: { id_autor: id },
    });
    if (!autor) {
      return res.status(404).json({ error: "Autor no encontrado" });
    }
    res.json(autor);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener el autor" });
  }
});

app.post("/api/autores", async (req, res) => {
  try {
    const { nombre, correo, nacionalidad, biografia } = req.body;
    if (!nombre || !correo) {
      return res.status(400).json({ error: "El nombre y el correo son obligatorios" });
    }
    const nuevoAutor = await prisma.autor.create({
      data: { nombre, correo, nacionalidad, biografia },
    });
    res.status(201).json(nuevoAutor);
  } catch (error) {
    res.status(500).json({ error: "Error al crear el autor" });
  }
});

app.put("/api/autores/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, correo, nacionalidad, biografia } = req.body;
    const autorActualizado = await prisma.autor.update({
      where: { id_autor: id },
      data: { nombre, correo, nacionalidad, biografia },
    });
    res.json(autorActualizado);
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar el autor" });
  }
});

app.delete("/api/autores/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.autor.delete({
      where: { id_autor: id },
    });
    res.json({ message: "Autor eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar el autor" });
  }
});

// RUTAS CATEGORIAS
app.get("/api/categorias", async (req, res) => {
  try {
    const categorias = await prisma.categoria.findMany();
    res.json(categorias);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener categorías" });
  }
});

app.get("/api/categorias/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const categoria = await prisma.categoria.findUnique({
      where: { id_categoria: id },
    });
    if (!categoria) {
      return res.status(404).json({ error: "Categoría no encontrada" });
    }
    res.json(categoria);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener la categoría" });
  }
});

app.post("/api/categorias", async (req, res) => {
  try {
    const { nombre_categoria, clasificacion } = req.body;
    if (!nombre_categoria || !clasificacion) {
      return res.status(400).json({ error: "El nombre de la categoría y la clasificación son obligatorios" });
    }
    const nuevaCategoria = await prisma.categoria.create({
      data: { nombre_categoria, clasificacion },
    });
    res.status(201).json(nuevaCategoria);
  } catch (error) {
    res.status(500).json({ error: "Error al crear la categoría" });
  }
});

app.put("/api/categorias/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre_categoria, clasificacion } = req.body;
    const categoriaActualizada = await prisma.categoria.update({
      where: { id_categoria: id },
      data: { nombre_categoria, clasificacion },
    });
    res.json(categoriaActualizada);
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar la categoría" });
  }
});

app.delete("/api/categorias/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.categoria.delete({
      where: { id_categoria: id },
    });
    res.json({ message: "Categoría eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar la categoría" });
  }
});

// RUTAS LIBROS
app.get("/api/libros", async (req, res) => {
  try {
    const libros = await prisma.libro.findMany({
      include: { autor: true, categoria: true },
    });
    res.json(libros);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener libros" });
  }
});

app.get("/api/libros/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const libro = await prisma.libro.findUnique({
      where: { id_libro: id },
      include: { autor: true, categoria: true },
    });
    if (!libro) {
      return res.status(404).json({ error: "Libro no encontrado" });
    }
    res.json(libro);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener el libro" });
  }
});

app.post("/api/libros", async (req, res) => {
  try {
    const { titulo, anio_publicacion, resumen, autor_id, categoria_id } = req.body;
    if (!titulo || titulo.length < 10) {
      return res.status(400).json({ error: "El título es obligatorio y debe tener al menos 10 caracteres" });
    }
    if (!anio_publicacion || anio_publicacion <= 1900) {
      return res.status(400).json({ error: "El año de publicación debe ser mayor a 1900" });
    }
    const nuevoLibro = await prisma.libro.create({
      data: { titulo, anio_publicacion, resumen, autor_id, categoria_id },
    });
    res.status(201).json(nuevoLibro);
  } catch (error) {
    res.status(500).json({ error: "Error al crear el libro" });
  }
});

app.put("/api/libros/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, anio_publicacion, resumen, autor_id, categoria_id } = req.body;
    const libroActualizado = await prisma.libro.update({
      where: { id_libro: id },
      data: { titulo, anio_publicacion, resumen, autor_id, categoria_id },
    });
    res.json(libroActualizado);
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar el libro" });
  }
});

app.delete("/api/libros/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.libro.delete({
      where: { id_libro: id },
    });
    res.json({ message: "Libro eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar el libro" });
  }
});

// CONSULTAS ESPECIFICAS
app.get("/api/libros/anio/:anio", async (req, res) => {
  try {
    const { anio } = req.params;
    const libros = await prisma.libro.findMany({
      where: { anio_publicacion: parseInt(anio) },
      include: { autor: true, categoria: true },
    });
    res.json(libros);
  } catch (error) {
    res.status(500).json({ error: "Error al buscar libros por año" });
  }
});

app.get("/api/libros/autor/:autorId", async (req, res) => {
  try {
    const { autorId } = req.params;
    const libros = await prisma.libro.findMany({
      where: { autor_id: autorId },
      include: { autor: true, categoria: true },
    });
    res.json(libros);
  } catch (error) {
    res.status(500).json({ error: "Error al buscar libros por autor" });
  }
});

app.get("/api/libros/categoria/:categoriaId", async (req, res) => {
  try {
    const { categoriaId } = req.params;
    const libros = await prisma.libro.findMany({
      where: { categoria_id: categoriaId },
      include: { autor: true, categoria: true },
    });
    res.json(libros);
  } catch (error) {
    res.status(500).json({ error: "Error al buscar libros por categoría" });
  }
});

app.get("/api/libros/clasificacion/:clasificacion", async (req, res) => {
  try {
    const { clasificacion } = req.params;
    const libros = await prisma.libro.findMany({
      where: { categoria: { clasificacion: clasificacion } },
      include: { autor: true, categoria: true },
    });
    res.json(libros);
  } catch (error) {
    res.status(500).json({ error: "Error al buscar libros por clasificación" });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
