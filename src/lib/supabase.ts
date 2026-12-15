import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!
);

export async function deleteBySource(source: string): Promise<void> {
  const { error } = await supabase
    .from("documents")
    .delete()
    .contains("metadata", { source });

  if (error) throw new Error(error.message);
}

export async function insertDocuments(
  rows: { content: string; metadata: object; embedding: number[] }[]
): Promise<void> {
  if (rows.length === 0) return;

  const { error } = await supabase.from("documents").insert(rows);

  if (error) throw new Error(error.message);
}

export async function matchDocuments(
  queryEmbedding: number[],
  matchCount = 3
): Promise<{ id: number; content: string; metadata: Record<string, unknown>; similarity: number }[]> {
  const { data, error } = await supabase.rpc("match_documents", {
    query_embedding: queryEmbedding,
    match_count: matchCount,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}