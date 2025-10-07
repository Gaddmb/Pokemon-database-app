import { Pokemon } from "../src/db/sequelize.js";
import { UniqueConstraintError, ValidationError } from "sequelize";

export default async function updatePokemon(req, res) {
  try {
    const pokemon = await Pokemon.findByPk(req.params.id);

    if (!pokemon) {
      return res.status(404).json({ error: "Pokémon introuvable" });
    }

    await pokemon.update(req.body);

    const message = `Le pokémon ${pokemon.name} a bien été modifié.`;
    res.json({ message, data: pokemon });
  } catch (error) {
    // a la ligne 10 on importe ValidationError de sequelize pour vérifier si l'erreur est une erreur de validation de données
    if (error instanceof ValidationError) {
      return res.status(400).json({ message: error.message, data: error });
    }

    if (error instanceof UniqueConstraintError) {
      return res.status(400).json({ message: error.message, data: error });
    }
    res.status(400).json({ error: "Erreur lors de la mise à jour du pokémon" });
    console.error("Erreur détaillée :", error);
  }
}

//!---------------------------------------------------------------------------------

// app.put("/api/pokemons/:id", (req, res) => {
// Dans ma première version, j’ai fait pokemons = pokemons.map(...), ce qui échoue car pokemons est une constante et que le but et de modifier un tableau existant . La nouvelle version corrige ça : on cherche l’index du Pokémon, on vérifie qu’il existe, puis on modifie directement pokemons[index]. C’est plus simple à comprendre et plus efficace, sans recréer tout le tableau.

// const id = parseInt(req.params.id, 10);
// const index = pokemons.findIndex((p) => p.id === id);

// Vérifier si le Pokémon existe
// if (index !== -1) {
// 4️⃣ Créer un nouvel objet combinant les données envoyées par le client et l'ID
// const pokemonUpdated = { ...req.body, id };

//     5️⃣ Modifier directement le Pokémon dans le tableau à l'index trouvé
//     ✅ Assignation directe : plus simple, plus rapide, plus lisible pour une modification
//     pokemons[index] = pokemonUpdated;

//     const message = `Le pokemon ${pokemonUpdated.name} a bien été modifié.`;
//     res.json(success(message, pokemonUpdated));

// } else {
// res.status(404).send("Pokemon non trouvé");
// }
// });
