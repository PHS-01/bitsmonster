"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "./server";
import { MAX_TOTAL_POINTS, STAT_MIN, STAT_MAX } from "@/lib/constants/monsters";

const TYPES = ["fire", "water", "grass", "electric", "normal"];

const STAT_LABELS = {
  hp: "HP",
  attack: "Ataque",
  defense: "Defesa",
  speed: "Velocidade",
};

function getField(input, key) {
  if (input instanceof FormData) return input.get(key);
  return input?.[key];
}

function parseNumber(value) {
  if (value === null || value === undefined || value === "") return NaN;
  return Number(String(value).trim().replace(",", "."));
}

function readMonster(input) {
  const imageUrl = String(getField(input, "image_url") ?? "").trim() || null;

  const monster = {
    name: String(getField(input, "name") ?? "").trim(),
    description: String(getField(input, "description") ?? "").trim() || null,
    type: String(getField(input, "type") ?? "").trim(),
    image_url: imageUrl,
    weight: parseNumber(getField(input, "weight")),
    height: parseNumber(getField(input, "height")),
    hp: parseNumber(getField(input, "hp")),
    attack: parseNumber(getField(input, "attack")),
    defense: parseNumber(getField(input, "defense")),
    speed: parseNumber(getField(input, "speed")),
  };

  if (!monster.name) {
    return { error: "Informe o nome do monstro." };
  }

  if (!TYPES.includes(monster.type)) {
    return { error: "Selecione um elemento válido." };
  }

  if (imageUrl && !/^(https?:\/\/|\/)/i.test(imageUrl)) {
    return {
      error: "A URL da imagem deve começar com http://, https:// ou /.",
    };
  }

  if (
    !Number.isFinite(monster.weight) ||
    !Number.isFinite(monster.height) ||
    monster.weight <= 0 ||
    monster.height <= 0
  ) {
    return { error: "Peso e altura devem ser maiores que 0." };
  }

  for (const [stat, label] of Object.entries(STAT_LABELS)) {
    const value = monster[stat];
    if (!Number.isInteger(value) || value < STAT_MIN || value > STAT_MAX) {
      return {
        error: `${label} deve ser um número inteiro entre ${STAT_MIN} e ${STAT_MAX}.`,
      };
    }
  }

  const totalPoints =
    monster.hp + monster.attack + monster.defense + monster.speed;

  if (totalPoints > MAX_TOTAL_POINTS) {
    return {
      error: `A soma dos atributos não pode passar de ${MAX_TOTAL_POINTS} pontos (atual: ${totalPoints}).`,
    };
  }

  return { monster };
}

export async function createMonster(input) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { error: "Faça login para criar monstros." };

  const { monster, error: invalid } = readMonster(input);
  if (invalid) return { error: invalid };

  const { data, error } = await supabase
    .from("monsters")
    .insert({ ...monster, user_id: user.id })
    .select()
    .single();

  if (error) return { error: error.message };

  revalidatePath("/monsters");
  revalidatePath("/monsters/my");
  revalidatePath("/battle");
  return { data };
}

export async function updateMonster(id, input) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { error: "Faça login para editar monstros." };

  const { monster, error: invalid } = readMonster(input);
  if (invalid) return { error: invalid };

  const { data, error } = await supabase
    .from("monsters")
    .update(monster)
    .eq("id", id)
    .eq("user_id", user.id)
    .select();

  if (error) return { error: error.message };
  if (!data || data.length === 0) {
    return { error: "Monstro não encontrado ou você não é o dono." };
  }

  revalidatePath("/monsters");
  revalidatePath("/monsters/my");
  revalidatePath(`/monsters/${id}`);
  revalidatePath("/battle");
  return { data: data[0] };
}

export async function deleteMonster(id) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { error: "Faça login para excluir monstros." };

  const { data, error } = await supabase
    .from("monsters")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id)
    .select();

  if (error) return { error: error.message };
  if (!data || data.length === 0) {
    return { error: "Monstro não encontrado ou você não é o dono." };
  }

  revalidatePath("/monsters");
  revalidatePath("/monsters/my");
  revalidatePath(`/monsters/${id}`);
  revalidatePath("/battle");
  return { success: true };
}
