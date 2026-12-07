"use server";

import { createClient } from "./server";

async function attachProfiles(supabase, monsters) {
  const list = monsters ?? [];
  const userIds = [...new Set(list.map((m) => m.user_id).filter(Boolean))];

  if (userIds.length === 0) {
    return list.map((m) => ({ ...m, profiles: null }));
  }

  const { data: profiles } = await supabase
    .from("profiles")
    .select("id, username, avatar_url")
    .in("id", userIds);

  const profilesMap = Object.fromEntries(
    (profiles ?? []).map((p) => [p.id, p]),
  );

  return list.map((monster) => ({
    ...monster,
    profiles: monster.user_id ? (profilesMap[monster.user_id] ?? null) : null,
  }));
}

export async function getMonstersWithCreators() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("monsters")
    .select("*, profiles(id, username, avatar_url)")
    .order("id", { ascending: true });

  if (!error) {
    return { data: data ?? [], error: null };
  }

  const { data: rawMonsters, error: fallbackError } = await supabase
    .from("monsters")
    .select("*")
    .order("id", { ascending: true });

  if (fallbackError) {
    return { data: [], error: fallbackError.message };
  }

  const merged = await attachProfiles(supabase, rawMonsters);
  return { data: merged, error: null };
}

export async function getMonsterById(id) {
  if (!id) return { data: null, error: null };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("monsters")
    .select("*, profiles(id, username, avatar_url)")
    .eq("id", id)
    .maybeSingle();

  if (!error) {
    return { data, error: null };
  }

  const { data: rawMonster, error: fallbackError } = await supabase
    .from("monsters")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (fallbackError || !rawMonster) {
    return { data: null, error: fallbackError?.message ?? null };
  }

  const [merged] = await attachProfiles(supabase, [rawMonster]);
  return { data: merged, error: null };
}

export async function getMyMonsters() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { data: [], error: null };

  const { data, error } = await supabase
    .from("monsters")
    .select("*, profiles(id, username, avatar_url)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (!error) {
    return { data: data ?? [], error: null };
  }

  const { data: rawMonsters, error: fallbackError } = await supabase
    .from("monsters")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (fallbackError) {
    return { data: [], error: fallbackError.message };
  }

  const merged = await attachProfiles(supabase, rawMonsters);
  return { data: merged, error: null };
}
