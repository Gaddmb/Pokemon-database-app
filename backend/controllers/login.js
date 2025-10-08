// memo Always import the initialized instance, not the raw model factory.
import { User } from "../src/db/sequelize.js";

export default async function loginUser(req, res) {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ where: { username } });
    if (!user)
      return res.status(404).json({ message: "Utilisateur non trouvé" });

    const isValid = await user.verifyPassword(password);
    if (!isValid)
      return res.status(401).json({ message: "Mot de passe incorrect" });

    res.status(200).json({ message: "Connexion réussie", user: user.toJSON() });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
