import authController from "./auth.controller.js";
import { isAuth } from "../../middlewares/isAuth.js";
import { Router } from "express";

const router = Router();

router.post("/signup", authController.signup);
router.post("/login", authController.login);
router.post("/logout", isAuth, authController.logout);

export default router;