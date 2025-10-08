import { Pokemon } from "../src/db/sequelize.js";
import { UniqueConstraintError, ValidationError } from "sequelize";

export default async function createPokemon(req, res) {
  try {
    // j'aurais pu faire const pokemon = await Pokemon.create(req.body) grace a sequelize mais j'utilise cette methode car Ça montre explicitement quelles propriétés sont attendues dans la requête Plus lisible, plus pédagogique filtrer ou valider moi-même avant d’envoyer à Sequelize.

    const { name, hp, cp, picture, types } = req.body;

    const pokemon = await Pokemon.create({ name, hp, cp, picture, types });

    res.json({
      message: `Le pokémon ${pokemon.name} a bien été créé.`,
      data: pokemon,
    });
  } catch (error) {
    // on importe ValidationError de sequelize pour vérifier si l'erreur est une erreur de validation de données
    if (
      error instanceof ValidationError ||
      error instanceof UniqueConstraintError
    ) {
      return res.status(400).json({ message: error.message, data: error });
    }

    res.status(500).json({
      error: "Erreur lors de la création du pokémon.",
    });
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
