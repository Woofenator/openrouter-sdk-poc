import {OpenRouter} from "@openrouter/sdk";
import {configDotenv} from "dotenv";

async function main() {

    const openRouter = new OpenRouter({
        apiKey: process.env.OPENROUTER_API_KEY
    });

    console.log("calling API");

    const response = await Promise.all(new Array(5).fill(undefined).map(() => chatRequest(openRouter)));

    console.log("Api Calls finished")
    console.log(response);
}

async function chatRequest(openRouter: OpenRouter) {

    const abortController = new AbortController();
    setTimeout(() => {abortController.abort()}, 1000)
    try {

        const response = await openRouter.chat.send({
            chatRequest: {
                model: "google/gemini-2.5-flash-lite",
                messages: [
                    { role: "user", content: "Explain quantum computing" }
                ],
            },
            },
            {
                signal: abortController.signal,
                retries: {strategy: "none"}
            },
        )

        return response;
    } catch (err) {
        console.error(err);

        return "timeout";
    }
}

process.on("unhandledRejection", (reason, promise) => {
    console.log("Unhandled rejection!", reason)
})

configDotenv();
await main();
