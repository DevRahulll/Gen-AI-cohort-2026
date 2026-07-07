import dotenv from "dotenv";
import OpenAI from "openai";
import path from "path";
import { fileURLToPath } from "url";

// because .env is on parent folder and this folder not able to go throught so we have to manually tell openai about the location of env
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const client = new OpenAI();

async function init() {
    const result = await client.responses.create({
        model: "gpt-4o-mini",
        input: "Hey, my name is Rahul",
    });

    console.log(result.output_text);
}

init();
