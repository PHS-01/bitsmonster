import MonsterForm from "@/components/monsters/MonsterForm";
import { getMonsterById } from "@/lib/supabase/monsters";
import { getCurrentUserId } from "@/lib/supabase/profiles";
import { Container } from "@mui/material";
import { notFound, redirect } from "next/navigation";

export const metadata = {
  title: "Editar monstro",
};

export default async function EditMonsterPage({ params }) {
  const { id } = await params;

  const [{ data: monster, error }, userId] = await Promise.all([
    getMonsterById(id),
    getCurrentUserId(),
  ]);

  if (error) {
    throw new Error(error);
  }

  if (!monster) {
    notFound();
  }

  if (!userId) {
    redirect(`/auth?next=/monsters/${id}/edit`);
  }

  if (monster.user_id !== userId) {
    redirect("/monsters/my");
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, sm: 5 } }}>
      <MonsterForm mode="edit" monster={monster} />
    </Container>
  );
}
