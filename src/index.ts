import express from "express";
import type { Request, Response } from "express";
import getEnv from "./utils/validateEnv.js";
import dotenv from "dotenv";

dotenv.config({ quiet: true });

const env = getEnv();
const app = express();

app.get("/", (req: Request, res: Response) => {
    res.send("TESTE INICIAL DA APLICAÇÃO");
})

app.listen(env.PORT, () => {
    console.log(`SERVIDOR RODANDO NA PORTA ${env.PORT}`);
});