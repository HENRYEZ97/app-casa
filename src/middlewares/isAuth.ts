import type { Request, Response, NextFunction } from "express";
import { StatusCodes, ReasonPhrases } from "http-status-codes";

export const isAuth = async (req: Request, res: Response, next: NextFunction) => {
    if (req.session && req.session.usuarioId) {
        return next();
    } else {
        return res.status(StatusCodes.UNAUTHORIZED).json(ReasonPhrases.UNAUTHORIZED);
    }
}