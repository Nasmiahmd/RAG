import { createClient } from '@supabase/supabase-js';
export const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY);
export async function deleteBySource(source) {
    const { error } = await supabase.from("documents").delete().contains("metadata", { source });
    if (error)
        throw new Error(error.message);
}
export async function inserDocuments(rows) {
    const { error } = await supabase.from("documents").insert(rows);
    if (error)
        throw new Error(error.message);
}
