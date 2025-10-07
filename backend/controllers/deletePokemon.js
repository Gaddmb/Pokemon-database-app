import { Pokemon } from "../src/db/sequelize.js";

export default async function deletePokemon(req, res) {
  try {
    const pokemon = await Pokemon.findByPk(req.params.id);
    await Pokemon.destroy({ where: { id: pokemon.id } });
    const message = `Le pokémon avec l'identifiant n°${pokemon.id} a bien été supprimé.`;
    res.json({ message, data: pokemon });
  } catch (error) {
    res.status(400).json({ error: "Erreur lors de la suppression du pokémon" });
  }
}

//!---------------------------------------------------------------------------------

// app.delete("/api/pokemons/:id", (req, res) => {
// const id = parseInt(req.params.id, 10);
// const index = pokemons.findIndex((p) => p.id === id);

// if (index === -1) {
// return res.status(404).send("Pokemon non trouvé");
// } else {
// Supprimer le Pokémon à l'index trouvé
// ✅ splice() : plus cohérent avec DELETE, plus "fonctionnel" dans l'approche
// const pokemonDeleted = pokemons.splice(index, 1)[0];

//     const message = `Le pokemon ${pokemonDeleted.name} a bien été supprimé`;
//     res.json(success(message, pokemonDeleted));

// }
// });
