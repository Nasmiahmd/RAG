import OpenAI from "openai";
const EMBEDDING_MODEL = "text-embedding-3-small";
const CHAT_MODEL = "gpt-4o-mini";
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
export async function embed(texts) {
    const { data } = await openai.embeddings.create({
        model: EMBEDDING_MODEL,
        input: texts
    });
    return data.map((item) => item.embedding);
}
