const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());

// URI correcta
const uri = "mongodb+srv://al03015280_db_user:4icYNBnW4pDlXlEP@cluster0.mmf9xdi.mongodb.net/?appName=Cluster0";
mongoose.connect(uri)

// AQUÍ SOLO DEBE DECIR `uri`
mongoose.connect(uri)
    .then(() => console.log(" Conectado a MongoDB Atlas"))
    .catch(err => console.error(" Error de conexión:", err));

const usuarioSchema = new mongoose.Schema({
    email: { type: String, required: true },
    password: { type: String, required: true },
    rol: { type: String, required: true },
    nombre: String
});

const Usuario = mongoose.model('usuarios', usuarioSchema);

app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await Usuario.findOne({ email, password });

        if (!user) {
            return res.status(401).json({ success: false });
        }

        res.json({
            success: true,
            rol: user.rol,
            nombre: user.nombre
        });

    } catch (err) {
        res.status(500).json({ success: false });
    }
});

app.listen(3000, () => {
    console.log("🚀 Servidor activo en http://localhost:3000");
});
