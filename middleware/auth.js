const auth = require("basic-auth");

const basicAuthMiddleware = (req, res, next) => {
  const user = auth(req);

  const API_USER = process.env.API_USER || "admin";
  const API_PASS = process.env.API_PASS || "secret123";

  if (user && user.name === API_USER && user.pass === API_PASS) {
    return next();
  }

  res.set("WWW-Authenticate", 'Basic realm="Product Catalog API"');
  return res.status(401).json({ message: "Authentication required" });
};

module.exports = basicAuthMiddleware;