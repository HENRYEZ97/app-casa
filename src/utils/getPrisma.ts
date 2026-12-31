import { PrismaClient } from "../../generated/prisma/client.js";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import getEnv from "./validateEnv.js";

const env = getEnv();

const adapter = new PrismaMariaDb(env.DATABASE_URL);
const prisma = new PrismaClient ({ adapter });

export default prisma;