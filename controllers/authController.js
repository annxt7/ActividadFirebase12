const admin = require("../config/firebase");
const path = require("path");

// Registrar usuario
exports.registerUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await admin.auth().createUser({ email, password });
    res.redirect(`/index.html?email=${encodeURIComponent(user.email)}&uid=${user.uid}`);
  } catch (error) {
    res.send("Error creando usuario: " + error.message);
  }
};

// Iniciar sesión (solo por email)
exports.loginUser = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await admin.auth().getUserByEmail(email);
    res.redirect(`/index.html?email=${encodeURIComponent(user.email)}&uid=${user.uid}`);
  } catch (error) {
    res.send("Error iniciando sesión: " + error.message);
  }
};

// Cerrar sesión
exports.logout = (req, res) => {
  res.redirect("/login.html");
};
