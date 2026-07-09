import dotenv from "dotenv";
import { OpenAI } from "openai";
import path from "path";
import { fileURLToPath } from "url";
import { z } from "zod";
import { zodTextFormat } from "openai/helpers/zod";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const openai = new OpenAI();

const Step = z.object({
    explanation: z.string(),
    output: z.string(),
});

const MathReasoning = z.object({
    steps: z.array(Step),
    final_answer: z.string(),
});

const stream = await openai.responses
    .stream({
        model: "gpt-5.5",
        input: [
            {
                role: "system",
                content:
                    "You are a helpful math tutor. Guide the user through the solution step by step.",
            },
            { role: "user", content: "how can I solve 8x + 7 = -23" },
        ],
        text: {
            format: zodTextFormat(MathReasoning, "math_reasoning"),
        },
    })
    .on("response.refusal.delta", (event) => {
        process.stdout.write(event.delta);
    })
    .on("response.output_text.delta", (event) => {
        process.stdout.write(event.delta);
    })
    .on("response.output_text.done", () => {
        process.stdout.write("\n");
    })
    .on("response.error", (event) => {
        console.error(event.error);
    });

const math_reasoning = await stream.finalResponse();
console.log(math_reasoning);

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++=

// const calendarEvent = z.object({
//     name: z.string().describe("name of the participant"),
//     date: z.string().describe("date of the events"),
//     participants: z.array(
//         z.string().describe("name of participants on this date"),
//     ),
// });

// const response = await client.responses.parse({
//     model: "gpt-4o-mini",
//     input: [
//         {
//             role: "system",
//             content: "Extract the event information",
//         },
//         {
//             role: "user",
//             content: "Alice and Joe are going on hackathon on this friday",
//         },
//     ],
//     text: {
//         format: zodTextFormat(calendarEvent, "event"),
//     },
// });

// console.log(response.output_parsed);
