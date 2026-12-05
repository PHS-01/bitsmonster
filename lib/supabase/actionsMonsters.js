"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

const MONSTER_TYPES = ["fire", "water", "grass", "electric", "normal"];
const STAT_FIELDS = ["hp", "attack", "defense", "speed"];

function parseMonsterForm(formData) {
    const name = String(formData.get("name") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim() || null;
    const imageUrl = String(formData.get("image_url") ?? "").trim() || null;
    const type = String(formData.get("type") ?? "");
    const weight = Number(formData.get("weight"));
    const height = Number(formData.get("height"));

    if (!name) return { error: "Informe o nome do monstro." };
    if (!MONSTER_TYPES.includes(type)) return { error: "Tipo inválido." };
    if (!(weight > 0) || !(height > 0)) {
        return { error: "Peso e altura devem ser maiores que zero." };
    }

    const values = {
        name,
        description,
        image_url: imageUrl,
        type,
        weight,
        height,
    };

    for (const field of STAT_FIELDS) {
        const value = Number(formData.get(field));
        if (!Number.isInteger(value) || value < 10 || value > 100) {
            return { error: `O atributo "${field}" deve ser um inteiro entre 10 e 100.` };
        }
        values[field] = value;
    }

    return { values };
}

async function getAuthContext() {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    return { supabase, user };
}

function revalidateMonsterPages(id) {
    revalidatePath("/monsters");
    revalidatePath("/monsters/my");
    if (id) revalidatePath(`/monsters/${id}`);
}

export async function createMonster(formData) {
    const { supabase, user } = await getAuthContext();
    if (!user) return { error: "Você precisa estar logado para criar um monstro." };

    const parsed = parseMonsterForm(formData);
    if (parsed.error) return { error: parsed.error };

    const { data, error } = await supabase
        .from("monsters")
        .insert({ ...parsed.values, user_id: user.id })
        .select()
        .single();

    if (error) return { error: error.message };

    revalidateMonsterPages();
    return { monster: data, error: null };
}

export async function updateMonster(id, formData) {
    const { supabase, user } = await getAuthContext();
    if (!user) return { error: "Você precisa estar logado para editar um monstro." };

    const parsed = parseMonsterForm(formData);
    if (parsed.error) return { error: parsed.error };

    const { data, error } = await supabase
        .from("monsters")
        .update(parsed.values)
        .eq("id", id)
        .eq("user_id", user.id)
        .select()
        .single();

    if (error) {
        if (error.code === "PGRST116") {
            return { error: "Monstro não encontrado ou você não é o dono." };
        }
        return { error: error.message };
    }

    revalidateMonsterPages(id);
    return { monster: data, error: null };
}

export async function deleteMonster(id) {
    const { supabase, user } = await getAuthContext();
    if (!user) return { error: "Você precisa estar logado para excluir um monstro." };

    const { data, error } = await supabase.from("monsters").delete().eq("id", id).eq("user_id", user.id).select("id");

    if (error) return { error: error.message };
    if (!data?.length) {
        return { error: "Monstro não encontrado ou você não é o dono." };
    }

    revalidateMonsterPages(id);
    return { error: null };
}
