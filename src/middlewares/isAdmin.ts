import type { Request, Response, NextFunction } from "express";
import { StatusCodes, ReasonPhrases } from "http-status-codes";
import { UserTypes } from "../resources/usuarios/userType.constants.js";

const isAdmin = async (req: Request, res: Response, next: NextFunction) => {
    if (req.session.tipoUsuarioId === UserTypes.ADMIN) {
        next();
    } else {
        res.status(StatusCodes.FORBIDDEN).json(ReasonPhrases.FORBIDDEN);
    }
}

export default isAdmin;