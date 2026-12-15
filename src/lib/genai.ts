import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

function normalize(vec: number[]): number[] {
  const norm = Math.hypot(...vec);
  return norm > 0 ? vec.map((v) => v / norm) : vec;
}

export async function embed(
  texts: string[],
  taskType: "RETRIEVAL_DOCUMENT" | "RETRIEVAL_QUERY" = "RETRIEVAL_DOCUMENT"
): Promise<number[][]> {
  const cleaned = texts.map((t) => t.trim()).filter(Boolean);
  if (cleaned.length === 0) return [];

  const response = await ai.models.embedContent({
    model: "gemini-embedding-001",
    contents: cleaned,
    config: {
      taskType,
      outputDimensionality: 1536,
    },
  });

  return (response.embeddings ?? []).map((e) => normalize(e.values ?? []));
}

const CHAT_MODEL = "gemini-3.5-flash-lite"; // or your preferred Gemini text model

export async function ask(query: string, contextChunks: string[]): Promise<string> {
  const context =
    contextChunks.length > 0
      ? contextChunks.join("\n\n")
      : "(No matching passages were found in the document)";

  const response = await ai.models.generateContent({
    model: CHAT_MODEL,
    contents: `Context:\n${context}\n\nQuestion: ${query}`,
    config: {
      systemInstruction:
        'You answer questions using only the context passages provided. If the context does not contain enough information, say: "I could not find that information in the supplied document context." Do not invent facts beyond the context.',
      temperature: 0.2,
    },
  });

  return response.text ?? 'I could not find that information in the supplied document context.';
}
