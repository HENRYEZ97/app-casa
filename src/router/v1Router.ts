import usuariosRouter from "../resources/usuarios/usuarios.router.js";
import authRouter from "../resources/auth/auth.router.js";
import { Router } from "express";

const router = Router();

router.use("/usuarios", usuariosRouter);
router.use("/auth", authRouter);

export default router;