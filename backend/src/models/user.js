// identifiant unique
// mot de passe

import argon2 from "argon2";

export const UserModel = (sequelize, DataTypes) => {
  const User = sequelize.define("user", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: {
        msg: "Le nom est déjà pris",
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });

  // Hash password before creating a new user
  User.beforeCreate(async (user) => {
    user.password = await argon2.hash(user.password);
  });

  // Hash password if it is updated
  User.beforeUpdate(async (user) => {
    if (user.changed("password")) {
      user.password = await argon2.hash(user.password);
    }
  });

  // Instance method to verify password
  User.prototype.verifyPassword = function (plainPassword) {
    return argon2.verify(this.password, plainPassword);
  };

  return User;
};
