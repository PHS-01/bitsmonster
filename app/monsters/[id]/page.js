import MonsterDetails from "@/components/monsters/MonsterDetails";
import { getMonsterById } from "@/lib/supabase/monsters";
import { getCurrentUserId } from "@/lib/supabase/profiles";
import { Container } from "@mui/material";
import { notFound } from "next/navigation";
import { cache } from "react";

const fetchMonster = cache(async (id) => {
  const { data, error } = await getMonsterById(id);

  if (error) {
    throw new Error(error);
  }

  return data;
});

export async function generateMetadata({ params }) {
  const { id } = await params;
  const monster = await fetchMonster(id);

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
  const monster = await fetchMonster(id);

  if (!monster) {
    notFound();
  }

  const userId = await getCurrentUserId();
  const isOwner = Boolean(userId && monster.user_id === userId);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, sm: 5 } }}>
      <MonsterDetails monster={monster} isOwner={isOwner} />
    </Container>
  );
}