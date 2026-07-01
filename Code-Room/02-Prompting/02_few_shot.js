import "dotenv/config";
import OpenAI from "openai";

const client = new OpenAI({
    apiKey: process.env.OPENAI_KEY,
});

async function main() {
    const result = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            {
                role: "user",
                content: `
                what is 2+2 equal?
                Do not add anything else in ans, take the samples from the examples.
                Examples :
                - What is 5+4?
                Ans: 9 
                - What is 2+2?
                Ans: 4
                `,
            },
        ],
    });
    console.log(`Ans from OpenAI API:`, result.choices[0].message.content);
}

main();
