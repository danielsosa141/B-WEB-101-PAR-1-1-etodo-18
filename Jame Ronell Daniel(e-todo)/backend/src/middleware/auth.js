const JWT = require("jsonwebtoken");

async function authMidW(req, res, next) {
  try {
    const authH = req.headers.authorization;
    if (!authH) {
      return res.status(401).send("No token provided");
    }
    const token = authH.split(" ")[1];
    const decoded = JWT.verify(token, process.env.JWT_PASS);

    req.user = { id: decoded.id, email: decoded.email };
    next();
  } catch (error) {
    return res.status(401).json({ message: "Token error" });
  }
}

module.exports = authMidW;
