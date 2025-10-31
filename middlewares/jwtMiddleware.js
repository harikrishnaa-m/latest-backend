const jwt = require("jsonwebtoken");

const jwtMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Check for missing header
  if (!authHeader) {
    return res.status(400).json("No headers received");
  }

  // Check for invalid header format
  if (!authHeader.startsWith("Bearer ")) {
    return res.status(400).json("Invalid header received");
  }

  // Extract token (after 'Bearer ')
  const token = authHeader.slice(7);

  try {
    const tokenVerify = jwt.verify(token, "superkey2025");
    req.payload = tokenVerify;
    next(); // Proceed to next middleware or route
  } catch (err) {
    console.error("JWT verification failed:", err.message);
    return res.status(403).json("Invalid or expired token");
  }
};

module.exports = jwtMiddleware;
