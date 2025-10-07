import express from "express";
import morgan from "morgan";
import favicon from "serve-favicon";
import path from "path";
import bodyParser from "body-parser";
import { fileURLToPath } from "url";
import { sequelize, initDb } from "./src/db/sequelize.js";
import pokemonRoutes from "./routes/pokemonRoutes.js";
import helmet from "helmet";

const app = express();
const port = 3000;

// recréer __dirname pour ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middlewares
// morgan permet uniquement d'intercepter et logger les requette http
app.use(favicon(path.join(__dirname, "favicon.ico"))); // icône
app.use(morgan("dev")); // logging requêtes
app.use(bodyParser.json()); // parsing JSON
app.use(helmet());

// Brancher le router Pokémon sur /api/pokemons
app.use("/api/pokemons", pokemonRoutes);

// Démarrage du serveur et initialisation de la DB
const startServer = async () => {
  try {
    // Vérifier la connexion à la base
    await sequelize.authenticate();
    console.log("Connexion DB OK");

    // Initialisation + seed des pokémons mock
    await initDb();

    // Middleware 404
    app.use((req, res) => {
      res.status(404).json({ message: "Route not found" });
    });

    // Démarrage serveur Express
    app.listen(port, () =>
      console.log(`Serveur démarré sur http://localhost:${port}`)
    );
  } catch (err) {
    console.error("Erreur lors du démarrage du serveur :", err);
  }
};

startServer();
