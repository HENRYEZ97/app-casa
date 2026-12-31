import { type usuario } from "../../../generated/prisma/client.js";

export type usuarioDto = Omit<usuario, "senhaHash">;
export type createUsuarioDto = Pick<usuario, "nome" | "email" | "senhaHash" | "tipoUsuarioId">;
export type updateUsuarioDto = Partial<createUsuarioDto>;