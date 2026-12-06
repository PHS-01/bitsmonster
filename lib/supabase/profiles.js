"use server";
import { createClient } from "./server";

export async function getProfileById(id) {
    const supabase = await createClient();
    const { data, error } = await supabase.from("profiles").select("id, username, avatar_url").eq("id", id).single();
    return { data, error };
}

export async function getProfileByUsername(username) {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("profiles")
        .select("id, username, avatar_url")
        .eq("username", username)
        .maybeSingle();
    return { data, error };
}

export async function getCurrentProfile() {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();
    if (!user) return { data: null, error: null };

    return getProfileById(user.id);
}

export async function getCurrentUserId() {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();
    return user?.id ?? null;
}
