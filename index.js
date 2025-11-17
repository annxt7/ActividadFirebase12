require("dotenv").config();
const express = require("express");
const path = require("path");
const app = express();

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// Rutas
const authRoutes = require("./routes/authRoutes");
app.use("/", authRoutes);

// Servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor activo en puerto ${PORT}`));
