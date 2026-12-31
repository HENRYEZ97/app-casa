import prisma from "../../utils/getPrisma.js";
import { type usuarioDto } from "./usuarios.types.js";

export async function getAllUsuario():Promise<usuarioDto[]> {
    const usuario = await prisma.usuario.findMany();
    return usuario.map(u => {
        const { senhaHash, ...semSenha } = u
        return semSenha;
    });
}
