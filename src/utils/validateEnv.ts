import { cleanEnv, str, port } from "envalid";
import dotenv from "dotenv";

dotenv.config({ quiet: true });

function getEnv () {
    return cleanEnv (process.env, {
        PORT: port ({ default: 4000 }),
        NODE_ENV: str(),
        DATABASE_URL: str(),
    })
}

export default getEnv;