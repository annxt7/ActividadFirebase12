require("dotenv").config();
const express = require("express");
const path = require("path");
const app = express();

// Middlewares
app.use(express.urlencoded({ extended: true }));

// Rutas dinámicas
const authRoutes = require("./routes/authRoutes");
app.use("/", authRoutes);

// Archivos estáticos
app.use(express.static(path.join(__dirname, "public")));

// Servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor activo en puerto ${PORT}`));
