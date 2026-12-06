"use server";
import { createClient } from "./server";

export async function signIn(email, password) {
    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };
    return { success: true };
}

export async function signUp(email, password, username) {
    const name = String(username ?? "").trim();
    if (!/^[a-zA-Z0-9_]{3,20}$/.test(name)) {
        return { error: "O nome de treinador deve ter de 3 a 20 caracteres (letras, números ou _)." };
    }

    const supabase = await createClient();
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { username: name } },
    });
    if (error) return { error: error.message };
    return { success: true, needsEmailConfirmation: !data.session };
}

export async function signOut() {
    const supabase = await createClient();
    const { error } = await supabase.auth.signOut();
    if (error) return { error: error.message };
    return { success: true };
}
