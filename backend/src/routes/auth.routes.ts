import { Router } from "express";

import AuthController
  from "../controller/auth.controller.js";

import AuthMiddleware
  from "../middleware/auth.middleware.js";

const router = Router();

router.post(
  "/register",
  AuthController.register
);

router.post(
  "/login",
  AuthController.login
);

router.get(
  "/me",
  AuthMiddleware.authenticate,
  AuthController.me
);

router.post("/logout", AuthController.logout);

export default router;