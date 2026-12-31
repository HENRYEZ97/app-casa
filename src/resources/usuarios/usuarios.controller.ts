import { getAllUsuario } from "./usuarios.service.js";
import type { Request, Response } from "express";
import { handleError } from "./usuarios.error.js";
import { StatusCodes, ReasonPhrases } from "http-status-codes";

export const index = async (req: Request, res: Response) => {
    try {
        const usuario = await getAllUsuario();
        res.status(StatusCodes.OK).json(usuario);
    } catch (err) {
        console.log(err);
        handleError(err, res);
    }
}