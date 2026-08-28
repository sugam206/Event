import type {
  Request,
  Response,
  NextFunction,
} from "express";

import JWT from "../utils/jwt.js";

class AuthMiddleware {

  authenticate(
    req: Request,
    res: Response,
    next: NextFunction
  ) {

    try {

      const authHeader = req.headers.authorization;
      const cookieToken = req.headers.cookie?.match(/(?:^|;\s*)eventpulse_session=([^;]+)/)?.[1];
      const rawToken = authHeader?.startsWith("Bearer ")
        ? authHeader.slice(7)
        : cookieToken;

      if (!rawToken) {
        return res.status(401).json({
          message:
            "Authentication required",
        });
      }

      if (authHeader && !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
          message:
            "Invalid authorization format",
        });
      }

      const payload =
        JWT.verifyToken(rawToken);

      if (!payload.userId) throw new Error("Invalid session");
      (req as any).userId = payload.userId;

      next();

    } catch (error) {

      return res.status(401).json({
        message:
          "Invalid or expired token",
      });
    }
  }
}

export default new AuthMiddleware();