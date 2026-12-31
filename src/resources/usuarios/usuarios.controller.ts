import { createUsuario, deleteUsuario, findByUserEmail, getAllUsuario, readUsuario, updateUsuario } from "./usuarios.service.js";
import type { Request, Response } from "express";
import { handleError } from "./usuarios.error.js";
import { StatusCodes, ReasonPhrases } from "http-status-codes";
import { createUsuarioDto, updateUsuarioDto } from "./usuarios.types.js";

export const index = async (req: Request, res: Response) => {
    try {
        const usuario = await getAllUsuario();
        res.status(StatusCodes.OK).json(usuario);
    } catch (err) {
        console.log(err);
        handleError(err, res);
    }
}

export const create = async (req: Request, res: Response) => {
    const data = req.body as createUsuarioDto;
    try {
        if (await findByUserEmail(data.email)) {
            return res.status(StatusCodes.CONFLICT).json(ReasonPhrases.CONFLICT);
        }
        const usuario = await createUsuario(data);
        res.status(StatusCodes.CREATED).json(usuario);
    } catch (err) {
        console.log(err);
        handleError(err, res);
    }
}

export const read = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    try {
        const usuario = await readUsuario(id);
        if (!usuario) {
            res.status(StatusCodes.NOT_FOUND).json(ReasonPhrases.NOT_FOUND);
        } else {
            res.status(StatusCodes.OK).json(usuario);
        }
    } catch (err) {
        console.log(err);
        handleError(err, res);
    }
}

export const update = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const data = req.body as updateUsuarioDto;
    try {
        const usuario = await updateUsuario(id, data);
        if (!usuario) {
            res.status(StatusCodes.NOT_FOUND).json(ReasonPhrases.NOT_FOUND);
        } else {
            res.status(StatusCodes.OK).json(usuario);
        }
    } catch (err) {
        console.log(err);
        handleError(err, res);
    } 
}

export const remove = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    try {
        await deleteUsuario(id);
        res.status(StatusCodes.NO_CONTENT).json(ReasonPhrases.NO_CONTENT);
    } catch (err) {
        console.log(err);
        handleError(err, res);
    }
}

export default { index, create, read, update, remove };