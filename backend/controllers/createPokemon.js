import { Pokemon } from "../src/db/sequelize.js";
import { UniqueConstraintError, ValidationError } from "sequelize";

export default async function createPokemon(req, res) {
  try {
    const pokemon = await Pokemon.create(req.body);
    const message = `Le pokémon ${req.body.name} a bien été crée.`;
    res.json({ message, data: pokemon });
  } catch (error) {
    // a la ligne 11 on importe ValidationError de sequelize pour vérifier si l'erreur est une erreur de validation de données
    if (error instanceof ValidationError) {
      return res.status(400).json({ message: error.message, data: error });
    }

    if (error instanceof UniqueConstraintError) {
      return res.status(400).json({ message: error.message, data: error });
    }

    res.status(500).json({ error: "Erreur lors de la création du pokémon" });
  }
}

//!---------------------------------------------------------------------------------

// app.post("/api/pokemons", (req, res) => {
// Vérifier si un "name" est envoyé
// if (!req.body.name) {
// return res.status(400).json({ message: "Le nom du Pokémon est requis !" });
// }

// Créer l'objet Pokémon
// const id = getUniqueId(pokemons);
// const pokemonCreated = {
// ...req.body,
// id: id,
// created: new Date(),
// };

// pokemons.push(pokemonCreated);
// const message = `Le Pokémon ${pokemonCreated.name} a bien été créé`;
// res.json(success(message, pokemonCreated));
// });
