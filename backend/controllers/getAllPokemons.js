import { Pokemon } from "../src/db/sequelize.js";
import { Op } from "sequelize";

export default async function getAllPokemons(req, res) {
  try {
    // je destructures deux clé depuis req.query
    const { name, limit = 5 } = req.query;

    if (name) {
      if (name.length < 2) {
        return res.status(400).json({
          message: "Le terme de recherche doit contenir au moins 2 caractères.",
        });
      }
      // count gives you the total number of matches, ignoring the limit.
      // rows gives you the actual results, respecting the limit.

      const { count, rows } = await Pokemon.findAndCountAll({
        // name est la propiété du modele pokemon et l'autre name est le critère de la recherche
        where: { name: { [Op.like]: `%${name}%` } },
        order: [["name", "ASC"]],
        limit: parseInt(limit),
      });

      return res.json({
        message: `Il y a ${count} pokémons qui correspondent à "${name}".`,
        data: rows,
      });
    }

    const pokemons = await Pokemon.findAll({ order: [["name", "ASC"]] });
    res.json({
      message: "La liste des pokémons a bien été récupérée.",
      data: pokemons,
    });
  } catch (error) {
    res.status(500).json({
      error: "Erreur lors de la récupération des pokémons.",
    });
  }
}

//!---------------------------------------------------------------------------------

// app.get("/api/pokemons", (req, res) => {
// const pokemon = pokemons;
// const message = "Liste de pokémon a bien été trouvé";

// ( rappelle un tableau et toujours vrai )
// if (pokemons.length > 0) {
// res.json(success(message, pokemon));
// } else {
// res.status(404).send("Pokemon non trouvé");
// }
// });
