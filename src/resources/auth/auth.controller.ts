import type { Request, Response } from "express";
import type { LoginDto, SignupDto } from "./auth.types.js";
import { createUsuario } from "../usuarios/usuarios.service.js";
import { UserTypes } from "../usuarios/userType.constants.js";
import { StatusCodes, ReasonPhrases } from "http-status-codes";
import { handleError } from "./auth.errors.js";
import { checkCredential } from "./auth.service.js";

export const signup = async (req: Request, res: Response) => {
    const data = req.body as SignupDto;
    try {
        const usuario = await createUsuario({ ...data, tipoUsuarioId: UserTypes.CLIENT });
        if (usuario) {
            return res.status(StatusCodes.CREATED).json(ReasonPhrases.CREATED);
        }
    } catch (err) {
        console.log(err);
        handleError(err, res);
    }
}

export const login = async (req: Request, res: Response) => {
    const data = req.body as LoginDto;
    try {
        const usuario = await checkCredential(data);
        if(!usuario) {
            return res.status(StatusCodes.UNAUTHORIZED).json(ReasonPhrases.UNAUTHORIZED);
        }
        req.session.usuarioId = usuario.id;
        req.session.tipoUsuarioId = usuario.tipoUsuarioId;
        res.status(StatusCodes.OK).json(ReasonPhrases.OK);
    } catch (err) {
        console.log(err);
        handleError(err, res);
    }
}

export const logout = async (req: Request, res: Response) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(ReasonPhrases.INTERNAL_SERVER_ERROR)
        } else {
            return res.status(StatusCodes.OK).json(ReasonPhrases.OK);
        }
    });
}

export default { signup, login, logout };

