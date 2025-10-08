import express from "express";
import getAllPokemons from "../controllers/getAllPokemons.js";
import getPokemonById from "../controllers/getPokemonById.js";
import createPokemon from "../controllers/createPokemon.js";
import updatePokemon from "../controllers/updatePokemon.js";
import deletePokemon from "../controllers/deletePokemon.js";
import login from "../controllers/login.js";
const router = express.Router();

router.get("/", getAllPokemons);
router.get("/:id", getPokemonById);
router.post("/", createPokemon);
router.post("/login", login);
router.put("/:id", updatePokemon);
router.delete("/:id", deletePokemon);

export default router;
