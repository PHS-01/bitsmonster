"use server";
import { createClient } from "./server";

export async function checkDbConnection() {
    const supabase = await createClient();
    const { error } = await supabase.from("monsters").select("id", { count: "exact", head: true });
    return { online: !error };
}

export async function checkAuthStatus() {
    const supabase = await createClient();
    const {
        data: { user },
        error,
    } = await supabase.auth.getUser();
    return { loggedIn: !error && !!user };
}
