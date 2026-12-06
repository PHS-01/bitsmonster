import PageSection from "@/components/layout/PageSection";
import MonsterCatalog from "@/components/monsters/MonsterCatalog";
import { createClient } from "@/lib/supabase/server";
import { Container } from "@mui/material";

export const metadata = {
  title: "Catálogo de Monstros | BitsMonster",
  description: "Explore, pesquise e filtre todos os monstros cadastrados.",
};

async function getMonstersWithCreators(supabase) {
  const { data, error } = await supabase
    .from("monsters")
    .select("*, profiles(username)")
    .order("id", { ascending: true });

  if (!error) {
    return { monsters: data ?? [], error: null };
  }

  const { data: rawMonsters, error: fallbackError } = await supabase
    .from("monsters")
    .select("*")
    .order("id", { ascending: true });

  if (fallbackError) {
    return { monsters: [], error: fallbackError.message };
  }

  const userIds = [
    ...new Set((rawMonsters ?? []).map((m) => m.user_id).filter(Boolean)),
  ];

  let profilesMap = {};
  if (userIds.length > 0) {
    const { data: profiles } = await supabase
      .from("profiles")
      .select("id, username")
      .in("id", userIds);

    profilesMap = Object.fromEntries(
      (profiles ?? []).map((p) => [p.id, { username: p.username }]),
    );
  }

  const merged = (rawMonsters ?? []).map((monster) => ({
    ...monster,
    profiles: monster.user_id ? (profilesMap[monster.user_id] ?? null) : null,
  }));

  return { monsters: merged, error: null };
}

export default async function MonstersPage() {
  const supabase = await createClient();
  const monstersPromise = getMonstersWithCreators(supabase);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, sm: 4 } }}>
      <PageSection
        title="Catálogo de Monstros"
        subtitle="Explore, pesquise e filtre todas as criaturas disponíveis."
      >
        <MonsterCatalog monstersPromise={monstersPromise} />
      </PageSection>
    </Container>
  );
}
