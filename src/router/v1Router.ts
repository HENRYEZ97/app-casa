import usuariosRouter from "../resources/usuarios/usuarios.router.js";
import { Router } from "express";

const router = Router();

router.use("/usuarios", usuariosRouter);

export default router;