import MonsterDetails from "@/components/monsters/MonsterDetails";
import { createClient } from "@/lib/supabase/server";
import { Container } from "@mui/material";
import { notFound } from "next/navigation";
import { cache } from "react";

const getMonsterById = cache(async (id) => {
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
});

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

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, sm: 5 } }}>
      <MonsterDetails monster={monster} />
    </Container>
  );
}
