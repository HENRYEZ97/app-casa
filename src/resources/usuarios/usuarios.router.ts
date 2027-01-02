import { Router } from "express";
import userController from "../usuarios/usuarios.controller.js"
import isAdmin from "../../middlewares/isAdmin.js";
import { isAuth } from "../../middlewares/isAuth.js";

const router = Router();


router.get("/", isAuth, isAdmin, userController.index);
router.post("/", isAuth, isAdmin, userController.create);
router.get("/:id", isAuth, isAdmin, userController.read);
router.put("/:id", isAuth, isAdmin, userController.update);
router.delete("/:id", isAuth, isAdmin, userController.remove); 


export default router;