import JWT        from "jsonwebtoken";
import userModel  from "../models/userModel.js";

// ── USER AUTH ─────────────────────────────────────────
// Works with: Bearer token (web) AND cookie (React Native / Postman)
export const isAuth = async (req, res, next) => {
  try {
    let token;

    // 1. Bearer token in Authorization header (web frontend)
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    }

    // 2. Cookie fallback (React Native / Postman)
    if (!token && req.cookies?.token) {
      token = req.cookies.token;
    }

    if (!token) {
      return res.status(401).json({ success: false, message: "Unauthorized — please login" });
    }

    const decoded = JWT.verify(token, process.env.JWT_SECRET);
    req.user = await userModel.findById(decoded._id).select("-password");

    if (!req.user) {
      return res.status(401).json({ success: false, message: "User not found — please login again" });
    }

    next();
  } catch (error) {
    console.error("Auth error:", error.message);
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};

// ── ADMIN AUTH ────────────────────────────────────────
export const isAdmin = (req, res, next) => {
  if (req.user?.role !== "admin" && req.user?.role !== 1) {
    return res.status(403).json({ success: false, message: "Admin access only" });
  }
  next();
};
