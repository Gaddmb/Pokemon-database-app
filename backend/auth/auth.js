import jwt from "jsonwebtoken";
import "dotenv/config";

export default function auth(req, res, next) {
  // je recupere le token qui ressemble typiquement a ca ( Authorization: Bearer <token> )
  const authorizationHeader = req.headers.authorization;

  if (!authorizationHeader) {
    return res.status(401).json({
      message: "Vous n'avez pas fourni de jeton d'authentification.",
    });
  }

  // je coupe le header en deux parti comme ceci ( ["Bearer", "<token>"] et recupere la deuxieme parti [1] )
  const token = authorizationHeader.split(" ")[1];

  try {
    // je verifie si le token est valide , si valide je stock
    const decodedToken = jwt.verify(token, process.env.PRIVATE_KEY);
    const userId = decodedToken.userId;

    // Vérifie le userId si nécessaire (ex: req.body.userId correspond à celui du token)
    if (req.body.userId && req.body.userId !== userId) {
      return res
        .status(401)
        .json({ message: "L'identifiant de l'utilisateur est invalide." });
    }

    // j'ajoute userId a la req pour une utilisation facile des prochains middl ou routes
    req.userId = userId;

    // la requête peut continuer vers la route finale
    next();
  } catch (error) {
    return res.status(401).json({
      message: "L'utilisateur n'est pas autorisé à accéder à cette ressource.",
      error,
    });
  }
}

// auth = gardien de la route : il s’assure que l’utilisateur est bien authentifié avant de laisser passer la requête vers les routes protégées.
