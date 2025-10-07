import { Pokemon } from "../src/db/sequelize.js";

export default async function getPokemonById(req, res) {
  try {
    const pokemon = await Pokemon.findByPk(req.params.id);
    const message = "Un pokémon a bien été trouvé.";
    res.json({ message, data: pokemon });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Erreur lors de la récupération du pokémon" });
  }
}

//!---------------------------------------------------------------------------------

// app.get("/api/pokemons/:id", (req, res) => {
// l'objectif de parseInt est de convertir une chaîne de caractères en un entier mais aussi de s'assurer que la valeur est bien un nombre entier. grace a la methode findBypk pas besoin de me
// const id = parseInt(req.params.id, 10);
// const pokemon = pokemons.find((pokemon) => pokemon.id === id);
// const message = "un pokémon a bien été trouvé ";

// if (pokemon) {
// res.json(success(message, pokemon));
// } else {
// res.status(404).send("Pokemon non trouvé");
// }
// });
