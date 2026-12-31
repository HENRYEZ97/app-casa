import prisma from "../../utils/getPrisma.js";
import { createUsuarioDto, updateUsuarioDto, type usuarioDto } from "./usuarios.types.js";
import { genSalt, hash } from "bcryptjs";

export async function getAllUsuario():Promise<usuarioDto[]> {
    const usuario = await prisma.usuario.findMany();
    return usuario.map(u => {
        const { senhaHash, ...semSenha } = u
        return semSenha;
    });
}

export async function findByUserEmail(email: string):Promise<boolean> {
    return !!(await prisma.usuario.findFirst({ where: { email } }));
}

export async function createUsuario(data: createUsuarioDto):Promise<usuarioDto> {
    const salt = await genSalt();
    const passwordHash = await hash(data.senhaHash, salt);
    const { senhaHash, ...usuario } = await prisma.usuario.create ({
        data: { ...data, senhaHash: passwordHash },
    });
    return usuario
}

export async function readUsuario (id: number):Promise<usuarioDto | null> {
    const usuario = await prisma.usuario.findUnique({ where: {id} });
    if (!usuario) {
        return null
    }
    const { senhaHash, ...semSenha } = usuario;
    return semSenha
}

export async function updateUsuario (id: number, data: updateUsuarioDto):Promise<usuarioDto> {
    const dataUpdate = {...data}
    if (dataUpdate.senhaHash) {
        const salt = await genSalt();
        dataUpdate.senhaHash = await hash(dataUpdate.senhaHash, salt);
    }
    const updateUsuario = await prisma.usuario.update ({ where: {id}, data: dataUpdate });
    const { senhaHash, ...semSenha } = updateUsuario;
    return semSenha;
}

export async function deleteUsuario (id: number):Promise<usuarioDto | null> {
    const usuario = await prisma.usuario.delete ({ where: {id} });
    if(!usuario) {
        return null
    }
    const { senhaHash, ...semSenha } = usuario;
    return semSenha;
}