"use server";
import { createClient } from "./server";

export async function getMonstersWithCreators() {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("monsters")
        .select("*, creator:profiles(id, username, avatar_url)")
        .order("name");
    return { data, error };
}

export async function getMonsterById(id) {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("monsters")
        .select("*, creator:profiles(id, username, avatar_url)")
        .eq("id", id)
        .maybeSingle();
    return { data, error };
}

export async function getMyMonsters() {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();
    if (!user) return { data: [], error: null };

    const { data, error } = await supabase.from("monsters").select("*").eq("user_id", user.id).order("name");
    return { data, error };
}
