// memo Always import the initialized instance, not the raw model factory.
import { User } from "../src/db/sequelize.js";
import jwt from "jsonwebtoken";
import "dotenv/config";

export default async function loginUser(req, res) {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ where: { username } });
    if (!user)
      return res.status(404).json({ message: "Utilisateur non trouvé" });

    const isValid = await user.verifyPassword(password);
    if (!isValid)
      return res.status(401).json({ message: "Mot de passe incorrect" });

    // creation de jeton JW valide 1er etape
    const token = jwt.sign(
      { userId: user.id },
      process.env.PRIVATE_KEY, // secure
      { expiresIn: "24h" }
    );

    res
      .status(200)
      .json({ message: "Connexion réussi", user: user.toJSON(), token });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
