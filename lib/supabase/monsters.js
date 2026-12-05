import { createClient } from "@/lib/supabase/server";
import { cache } from "react";

const MONSTER_WITH_CREATOR = "*, profiles(username)";

export async function getMonstersWithCreators() {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("monsters")
        .select(MONSTER_WITH_CREATOR)
        .order("id", { ascending: true });

    if (!error) {
        return { monsters: data ?? [], error: null };
    }

    const { data: rawMonsters, error: fallbackError } = await supabase
        .from("monsters")
        .select("*")
        .order("id", { ascending: true });

    if (fallbackError) {
        return { monsters: [], error: fallbackError.message };
    }

    const userIds = [...new Set((rawMonsters ?? []).map(m => m.user_id).filter(Boolean))];

    let profilesMap = {};
    if (userIds.length > 0) {
        const { data: profiles } = await supabase.from("profiles").select("id, username").in("id", userIds);

        profilesMap = Object.fromEntries((profiles ?? []).map(p => [p.id, { username: p.username }]));
    }

    const merged = (rawMonsters ?? []).map(monster => ({
        ...monster,
        profiles: monster.user_id ? (profilesMap[monster.user_id] ?? null) : null,
    }));

    return { monsters: merged, error: null };
}

export async function getUserMonsters(userId) {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("monsters")
        .select(MONSTER_WITH_CREATOR)
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

    return {
        monsters: data ?? [],
        error: error?.message ?? null,
    };
}

export const getMonsterById = cache(async id => {
    const supabase = await createClient();

    const { data, error } = await supabase.from("monsters").select(MONSTER_WITH_CREATOR).eq("id", id).single();

    if (error) {
        if (error.code === "PGRST116" || error.code === "22P02") return null;
        throw new Error(error.message);
    }

    return data;
});
