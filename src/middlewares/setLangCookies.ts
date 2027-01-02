import type { Request, Response, NextFunction } from "express";
import getEnv from "../utils/validateEnv.js";

export function setLangCookie (req: Request, res: Response, next: NextFunction) {
    const env = getEnv();
    if (!('lang' in req.cookies)) {
        res.cookie('lang', env.DEFAULT_LANG);
    }
    next();
}