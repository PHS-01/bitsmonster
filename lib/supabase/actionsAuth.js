"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "./server";

const ERROR_MESSAGES = [
  ["invalid login credentials", "E-mail ou senha incorretos."],
  [
    "email not confirmed",
    "Confirme seu e-mail antes de entrar (veja sua caixa de entrada).",
  ],
  ["user already registered", "Este e-mail já está cadastrado."],
  [
    "password should be at least",
    "A senha precisa ter pelo menos 6 caracteres.",
  ],
  [
    "database error saving new user",
    "Não foi possível criar o perfil. Tente outro nome de treinador.",
  ],
  ["rate limit", "Muitas tentativas. Aguarde um pouco e tente de novo."],
];

function traduzirErro(message = "") {
  const found = ERROR_MESSAGES.find(([en]) =>
    message.toLowerCase().includes(en),
  );
  return found ? found[1] : message || "Algo deu errado. Tente novamente.";
}

export async function signIn(email, password) {
  const cleanEmail = String(email ?? "").trim();
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email: cleanEmail,
    password,
  });

  if (error) {
    return { error: traduzirErro(error.message) };
  }

  revalidatePath("/", "layout");
  return { success: true };
}

export async function signUp(email, password, username) {
  const cleanEmail = String(email ?? "").trim();
  const name = String(username ?? "").trim();

  if (!/^[a-zA-Z0-9_]{3,20}$/.test(name)) {
    return {
      error:
        "O nome de treinador deve ter de 3 a 20 caracteres (letras, números ou _).",
    };
  }

  const supabase = await createClient();

  const { data: existing } = await supabase
    .from("profiles")
    .select("id")
    .eq("username", name)
    .maybeSingle();

  if (existing) {
    return { error: "Esse nome de treinador já está em uso." };
  }

  const { data, error } = await supabase.auth.signUp({
    email: cleanEmail,
    password,
    options: { data: { username: name } },
  });

  if (error) {
    return { error: traduzirErro(error.message) };
  }

  if (data.user && data.user.identities?.length === 0) {
    return { error: "Este e-mail já está cadastrado." };
  }

  if (data.session) {
    revalidatePath("/", "layout");
  }

  return { success: true, needsEmailConfirmation: !data.session };
}

export async function signOut() {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    return { error: traduzirErro(error.message) };
  }

  revalidatePath("/", "layout");
  return { success: true };
}
