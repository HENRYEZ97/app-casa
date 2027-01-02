import express from "express";
import type { Request, Response } from "express";
import getEnv from "./utils/validateEnv.js";
import dotenv from "dotenv";
import router from "./router/index.js";
import cookieParser from "cookie-parser";
import { setLangCookie } from "./middlewares/setLangCookies.js";
import session from "express-session";
import { v4 as uuidv4 } from "uuid";
import "express-session";

declare module "express-session" {
    interface SessionData {
        usuarioId: number,
        tipoUsuarioId: number
    }
}

dotenv.config({ quiet: true });

const env = getEnv();
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(setLangCookie);
app.use(session({
    genid: () => uuidv4(),
    secret: 'Hi9Cf#mK98',
    resave: true,
    saveUninitialized: true,
    cookie: {
        httpOnly: true,
        sameSite: "lax",
        secure: env.NODE_ENV === "production",
        maxAge: 60 * 60 *1000 ,
    },
}));

app.get("/", (req: Request, res: Response) => {
    res.send("TESTE INICIAL DA APLICAÇÃO");
})

app.use(router);

app.listen(env.PORT, () => {
    console.log(`SERVIDOR RODANDO NA PORTA ${env.PORT}`);
});