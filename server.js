const express = require("express");

const app = express();
const PORT = 3000;

// servir frontend
app.use(express.static("public"));

// ruta para traer personajes
app.get("/api/personajes", async (req, res) => {

    try {

        const response = await fetch("https://rickandmortyapi.com/api/character");
        const data = await response.json();

        res.json(data.results);

    } catch (error) {

        res.status(500).json({ error: "Error al obtener personajes" });

    }

});

app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});