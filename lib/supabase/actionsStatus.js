"use server";

import { createClient } from "@/lib/supabase/server";
export async function checkDbConnection() {
    try {
        const supabase = await createClient();
        const { error } = await supabase.from("monsters").select("id", { count: "exact", head: true });

        return { online: !error };
    } catch {
        return { online: false };
    }
}

export async function checkUserAuth() {
    try {
        const supabase = await createClient();
        const { data, error } = await supabase.auth.getUser();

        return { online: !error && Boolean(data?.user) };
    } catch {
        return { online: false };
    }
}
