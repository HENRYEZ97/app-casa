import { usuario } from "../../../generated/prisma/client.js";
import prisma from "../../utils/getPrisma.js";
import { LoginDto } from "./auth.types.js";
import { compare } from "bcryptjs";

export async function checkCredential (data: LoginDto):Promise<usuario | null> {
    const usuario = await prisma.usuario.findFirst({ where: {email: data.email}});
    const ok = await compare (
        data.senhaHash,
        usuario ? usuario.senhaHash : "FAKEHASH"
    );
    return ok ? usuario : null;
}