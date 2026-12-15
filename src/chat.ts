import "dotenv/config";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { ask, embed } from "./lib/genai.js";
import { matchDocuments } from "./lib/supabase.js";

async function main() {
  const rl = readline.createInterface({ input, output });
  console.log("RAG chat - type exit to quit\n");

  try {
    while (true) {
      const query = (await rl.question("You: ")).trim();
      if (!query) continue;
      if (query.toLowerCase() === "exit") break;

      try {
        const [queryEmbedding] = await embed([query], "RETRIEVAL_QUERY");
        if (!queryEmbedding) {
          console.log("\nAssistant: Could not generate an embedding for that query.\n");
          continue;
        }

        const matches = await matchDocuments(queryEmbedding, 3);
        const answer = await ask(
          query,
          matches.map((m: { content: string }) => m.content)
        );

        console.log("\nAssistant:", answer, "\n");
      } catch (err) {
        console.error("\nError handling query:", err, "\n");
      }
    }
  } finally {
    rl.close();
  }
}

main();