const admin = require("firebase-admin");
const path = require("path");

// Inicializar Firebase Admin
const serviceAccount = require(path.join(__dirname, "../config/keys.json"));
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

// Registrar usuario
exports.registerUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await admin.auth().createUser({
      email,
      password,
    });

    // Redirige al home pasando email y uid por query
    res.redirect(`/home?email=${encodeURIComponent(user.email)}&uid=${user.uid}`);
  } catch (error) {
    res.send("Error creando usuario: " + error.message);
  }
};

// Iniciar sesión (solo por email)
exports.loginUser = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await admin.auth().getUserByEmail(email);

    res.redirect(`/home?email=${encodeURIComponent(user.email)}&uid=${user.uid}`);
  } catch (error) {
    res.send("Error iniciando sesión: " + error.message);
  }
};

// Cerrar sesión
exports.logout = (req, res) => {
  res.redirect("/login");
};
