import { TOKEN_SECRET } from "../config.js";
import jwt from "jsonwebtoken";

export const authRequired = (req, res, next) => {
  // 1. Buscar token en cookie
  let token = req.cookies?.token;

  // 2. Si no hay cookie, buscar en header Authorization
  if (!token && req.headers.authorization) {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    }
  }

  // 3. Si no hay token en ninguno → error
  if (!token) {
    return res.status(401).json({ message: "No token, authorization denied" });
  }

  // 4. Verificar el token
  jwt.verify(token, TOKEN_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    req.user = user;
    next(); // ¡asegúrate que esté bien escrito!
  });
};
