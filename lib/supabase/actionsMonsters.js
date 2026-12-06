"use server";
import { revalidatePath } from "next/cache";
import { createClient } from "./server";

const TYPES = ["fire", "water", "grass", "electric", "normal"];
const STATS = ["hp", "attack", "defense", "speed"];

function readMonster(formData) {
    const monster = {
        name: String(formData.get("name") ?? "").trim(),
        description: String(formData.get("description") ?? "").trim() || null,
        type: formData.get("type"),
        weight: Number(formData.get("weight")),
        height: Number(formData.get("height")),
        hp: Number(formData.get("hp")),
        attack: Number(formData.get("attack")),
        defense: Number(formData.get("defense")),
        speed: Number(formData.get("speed")),
    };

    if (!monster.name) return { error: "Informe o nome do monstro." };
    if (!TYPES.includes(monster.type)) return { error: "Tipo inválido." };
    if (!(monster.weight > 0) || !(monster.height > 0)) {
        return { error: "Peso e altura devem ser maiores que 0." };
    }
    for (const stat of STATS) {
        const value = monster[stat];
        if (!Number.isInteger(value) || value < 10 || value > 100) {
            return { error: `${stat} deve ser um número inteiro entre 10 e 100.` };
        }
    }
    return { monster };
}

export async function createMonster(formData) {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();
    if (!user) return { error: "Faça login para criar monstros." };

    const { monster, error: invalid } = readMonster(formData);
    if (invalid) return { error: invalid };

    const { data, error } = await supabase
        .from("monsters")
        .insert({ ...monster, user_id: user.id })
        .select()
        .single();
    if (error) return { error: error.message };

    revalidatePath("/monsters");
    revalidatePath("/gerenciar");
    return { data };
}

export async function updateMonster(id, formData) {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();
    if (!user) return { error: "Faça login para editar monstros." };

    const { monster, error: invalid } = readMonster(formData);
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
    revalidatePath("/gerenciar");
    return { data: data[0] };
}

export async function deleteMonster(id) {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();
    if (!user) return { error: "Faça login para excluir monstros." };

    const { data, error } = await supabase.from("monsters").delete().eq("id", id).eq("user_id", user.id).select();
    if (error) return { error: error.message };
    if (!data || data.length === 0) {
        return { error: "Monstro não encontrado ou você não é o dono." };
    }

    revalidatePath("/monsters");
    revalidatePath("/gerenciar");
    return { success: true };
}
