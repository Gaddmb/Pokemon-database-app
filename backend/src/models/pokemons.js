// sequelize → instance de Sequelize, connectée à la base, qui permet de définir le model et d’interagir avec la table.

// DataTypes → contient tous les types SQL que tu peux utiliser pour définir les colonnes (STRING, INTEGER, BOOLEAN, etc.).

// On exporte par défaut une fonction qui crée le model Pokemon
// sequelize	Connexion à la base et outil pour créer le model
// DataTypes	Types SQL pour définir la structure des colonnes

// les types de pokemon autorisé
const valideTypes = [
  "Plante",
  "Poison",
  "Feu",
  "Eau",
  "Insecte",
  "Vol",
  "Normal",
  "Electrik",
  "Fée",
];

export const pokemonModel = (sequelize, DataTypes) => {
  // On retourne le model créé avec sequelize.define
  return sequelize.define(
    "Pokemon", // Nom du model / table (par défaut la table sera "Pokemons")
    {
      // Définition des colonnes de la table
      id: {
        type: DataTypes.INTEGER, // Type SQL INTEGER
        primaryKey: true, // Clé primaire
        autoIncrement: true, // S’incrémente automatiquement
      },
      name: {
        type: DataTypes.STRING, // Type SQL STRING
        allowNull: false, // Obligatoire, ne peut pas être null
        unique: {
          msg: "Le nom est deja pris",
        },
        validate: {
          notEmpty: { msg: "Le nom ne peut pas être vide." },
          notNull: { msg: "Le nom est une propriété requise." },
        },
      },
      hp: {
        type: DataTypes.INTEGER,
        allowNull: false,
        // j'ajoute des règles de validation qui me permettent de personnaliser les messages d'erreur
        validate: {
          isInt: {
            msg: "Utilisez uniquement des nombres entiers pour les points de vie.",
          },
          min: {
            args: [0],
            msg: "Les points de vie doivent être supérieurs ou égaux à 0.",
          },
          max: {
            args: [999],
            msg: "Les points de vie doivent être inférieurs ou égaux à 999.",
          },
          notNull: { msg: "Les points de vie sont une propriété requise." },
        },
      },
      cp: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          isInt: {
            msg: " Utilisez uniquement des nombres entiers pour les points de combat.",
          },
          min: {
            args: [0],
            msg: "Les points de combat doivent être supérieurs ou égaux à 0.",
          },
          max: {
            args: [99],
            msg: "Les points de combat doivent être inférieurs ou égaux à 99.",
          },
          notNull: { msg: "Les points de combat sont une propriété requise." },
        },
      },
      picture: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          isUrl: {
            msg: "Utilisez une URL valide pour l’image.",
          },
          notNull: { msg: "L’image est une propriété requise." },
        },
      },
      types: {
        type: DataTypes.STRING,
        allowNull: false,

        // les données sont stockées en base sous forme de chaîne de caractères
        // mais dans notre code, on souhaite manipuler un tableau de types (plus pratique) => on utilise des getters et setters pour faire la conversion automatiquement
        get() {
          return this.getDataValue("types").split(","); // transforme la chaîne de caractères en tableau grace a la méthode split
        },
        set(types) {
          this.setDataValue("types", types.join()); // transforme le tableau en chaîne de caractères grace a la méthode join
        }, // transforme le tableau en chaîne de caractères
        validate: {
          // attention isTypesValid est un nom ramdome que j'ai choisis
          // ici je teste la condition de l'erreur
          isTypesValid(value) {
            if (!value) {
              // remember when Use throw new Error(...) when something invalid happens that should stop execution.
              throw new Error("Un pokémon doit au moins avoir un type.");
            }
            if (value.split(",").length > 3) {
              throw new Error("Un pokémon ne peut pas avoir plus de 3 types.");
            }
            // obligé d'utiliser la methode split car il me renvoie une valeur brut
            value.split(",").forEach((type) => {
              if (!valideTypes.includes(type)) {
                throw new Error(
                  `Le type d'un pokémon doit appartenir a la liste  suivante ${valideTypes}`
                );
              }
            });
          },
        },
      },
    },
    {
      // Options du model
      timestamps: true, // Sequelize ajoute automatiquement des colonnes de date
      createdAt: "created", // Colonne pour la date de création = "created"
      updatedAt: false, // Pas de colonne pour la date de modification
    }
  );
};

//  quand j'appelles sequelize.define(...), je dis à Sequelize :
// "Voilà le plan de ma table qui s'appelle (Pokemon)."
// Ensuite, tu pourras créer des instances (des lignes de données) qui iront s’enregistrer dans ta table dans MariaDB (via XAMPP)
