import MonsterDetails from "@/components/MonsterDetails";
import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";

async function getMonsterById(id) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("monsters")
    .select("*, profiles(username)")
    .eq("id", id)
    .single();

  if (error) {
    if (error.code === "PGRST116") return null;
    throw new Error(error.message);
  }

  return data;
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const monster = await getMonsterById(id);

  if (!monster) {
    return { title: "Criatura não encontrada | BitsMonster" };
  }

  return {
    title: `${monster.name} | BitsMonster`,
    description:
      monster.description || `Detalhes e atributos de ${monster.name}.`,
  };
}

export default async function MonsterDetailsPage({ params }) {
  const { id } = await params;
  const monster = await getMonsterById(id);

  if (!monster) {
    notFound();
  }

  return <MonsterDetails monster={monster} />;
}
