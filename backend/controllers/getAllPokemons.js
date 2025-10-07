import { Pokemon } from "../src/db/sequelize.js";
import { Op } from "sequelize";

export default async function getAllPokemons(req, res) {
  try {
    if (req.query.name) {
      const name = req.query.name;
      const limit = parseInt(req.query.limit) || 5;

      if (name.length < 2) {
        const message = `le terme de recherche doit contenir au moin 2 caracteres`;
        return res.status(400).json({ message });
      }
      // count gives you the total number of matches, ignoring the limit.
      // rows gives you the actual results, respecting the limit.
      const { count, rows } = await Pokemon.findAndCountAll({
        where: {
          // name est la propiété du modele pokemon
          name: { [Op.like]: `%${name}%` }, // name est le critère de la recherche
        },
        order: [["name", "ASC"]],
        limit: limit,
      });
      const message = `il y a ${count} pokemons qui correspondent au terme de recherche ${name}`;
      return res.json({ message, data: rows });
    }
    const pokemons = await Pokemon.findAll({ order: ["name"] });
    const message = "La liste des pokémons a bien été récupérée.";
    res.json({ message, data: pokemons });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Erreur lors de la récupération des pokémons" });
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
