import { Sequelize, DataTypes } from "sequelize";
import { pokemonModel } from "../models/pokemons.js";
import { pokemons } from "./mock-pokemon.js";

// je mets en place l'ajoute du nouvelle utilisateur en base de données au demarrage de mon API REST
import { UserModel as defineUserModel } from "../models/user.js";

// Création de l'instance Sequelize pour se connecter à MariaDB
// "pokedex" → nom de la base, "root" → user, "" → mot de passe
export const sequelize = new Sequelize("pokedex", "root", "", {
  host: "localhost", // serveur local
  dialect: "mariadb", // type de base
  logging: false, // désactive affichage SQL dans console
});

// Création du modèle Pokémon associé à Sequelize
export const Pokemon = pokemonModel(sequelize, DataTypes);
// defineUserModel is just an alias — another name for the same exported function
export const User = defineUserModel(sequelize, DataTypes);

// Fonction pour initialiser / synchroniser la base et insérer les mocks
export const initDb = async () => {
  // Synchronisation complète : force true = recrée toutes les tables
  await sequelize.sync({ force: true });
  console.log("La base de données Pokedex a bien été synchronisée");

  // Création de tous les pokémons mock dans la base
  // map() → transforme le tableau en tableau de Promises
  // Promise.all() → attend que toutes les Promises soient résolues
  const createdPokemons = await Promise.all(
    pokemons.map((p) =>
      // j'utilise la methode creat pour crée une nouvelle ligne dans la table
      Pokemon.create({
        name: p.name,
        hp: p.hp,
        cp: p.cp,
        picture: p.picture,
        types: p.types, // .join(" ") j'avais au debut joint pour transformer le tableau en chaine de caractere mais avec les getter et setter plus besoin de le faire
      })
    )
  );

  await User.create({
    username: "pikachu",
    password: "pikachu",
  });

  // Parcourt les instances créées et log proprement chaque Pokémon
  createdPokemons.forEach((p) => console.log(p.toJSON()));
};
