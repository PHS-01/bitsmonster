"use server";

import { createClient } from "./server";

export async function checkDbConnection() {
  try {
    const supabase = await createClient();
    const { error } = await supabase
      .from("monsters")
      .select("id", { count: "exact", head: true });

    return { online: !error };
  } catch {
    return { online: false };
  }
}

export async function checkAuthStatus() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    return { loggedIn: !error && !!user };
  } catch {
    return { loggedIn: false };
  }
}
