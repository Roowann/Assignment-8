import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "Login first" });

  const token = authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Login first" });


console.log("Token:", token);

  try {
    const decoded = jwt.verify(token, "secretKey"); 
    req.userId = decoded.userId;                   
    next();                                        
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};