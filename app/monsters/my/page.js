import MonsterCatalog from "@/components/MonsterCatalog";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Meus Monstros | BitsMonster",
};

async function getUserMonsters(supabase, userId) {
  const { data, error } = await supabase
    .from("monsters")
    .select("*, profiles(username)")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  return {
    monsters: data ?? [],
    error: error?.message ?? null,
  };
}

export default async function MyMonstersPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth?next=/monsters/my");
  }

  const monstersPromise = getUserMonsters(supabase, user.id);

  return (
    <MonsterCatalog
      monstersPromise={monstersPromise}
      title="Meus Monstros"
      createHref="/monsters/new"
      createLabel="Novo monstro"
      emptyTitle="Você ainda não criou nenhum monstro"
      emptyDescription="Crie sua primeira criatura personalizada para usar nas batalhas da arena."
    />
  );
}
