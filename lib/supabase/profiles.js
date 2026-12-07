"use server";

import { createClient } from "./server";

export async function getProfileById(id) {
  if (!id) return { data: null, error: null };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("id, username, avatar_url")
    .eq("id", id)
    .maybeSingle();

  return { data, error: error?.message ?? null };
}

export async function getProfileByUsername(username) {
  const cleanUsername = String(username ?? "").trim();
  if (!cleanUsername) return { data: null, error: null };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("id, username, avatar_url")
    .eq("username", cleanUsername)
    .maybeSingle();

  return { data, error: error?.message ?? null };
}

export async function getCurrentProfile() {
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { data: null, error: null };
  }

  const { data: profile, error } = await getProfileById(user.id);

  return {
    data: profile
      ? { ...profile, email: user.email }
      : {
          id: user.id,
          username: user.user_metadata?.username ?? null,
          avatar_url: null,
          email: user.email,
        },
    error,
  };
}

export async function getCurrentUserId() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user?.id ?? null;
}
