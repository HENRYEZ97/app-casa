import { type usuario } from "../../../generated/prisma/client.js";

export type SignupDto = Pick<usuario, "nome" | "email" | "senhaHash">
export type LoginDto = Pick<usuario, "email" | "senhaHash">