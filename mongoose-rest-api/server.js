// Import des dépendances
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Configuration de dotenv pour charger les variables d'environnement
dotenv.config({ path: './config/.env' });

const app = express();

// Middleware pour lire les données JSON
app.use(express.json());

// Connexion à MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connexion réussie à MongoDB Atlas"))
  .catch(err => console.error("❌ Erreur de connexion :", err));

// Import du modèle User
const User = require('./models/user');

// ROUTES CRUD

// 🟢 GET - Retourner tous les utilisateurs
app.get('/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 🟢 POST - Ajouter un utilisateur
app.post('/users', async (req, res) => {
  try {
    const newUser = new User(req.body);
    await newUser.save();
    res.status(201).json(newUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 🟡 PUT - Modifier un utilisateur par ID
app.put('/users/:id', async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 🔴 DELETE - Supprimer un utilisateur par ID
app.delete('/users/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "Utilisateur supprimé avec succès" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Démarrer le serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Serveur en marche sur le port ${PORT}`));
