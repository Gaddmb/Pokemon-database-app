import express from "express";
import getAllPokemons from "../controllers/getAllPokemons.js";
import getPokemonById from "../controllers/getPokemonById.js";
import createPokemon from "../controllers/createPokemon.js";
import updatePokemon from "../controllers/updatePokemon.js";
import deletePokemon from "../controllers/deletePokemon.js";
import login from "../controllers/login.js";
import auth from "../auth/auth.js";

const router = express.Router();

// Route protégée avec auth
router.get("/", auth, getAllPokemons);

// Route publique
router.get("/:id", getPokemonById);
router.post("/", auth, createPokemon);
router.post("/login", login);
router.put("/:id", auth, updatePokemon);
router.delete("/:id", auth, deletePokemon);

export default router;
