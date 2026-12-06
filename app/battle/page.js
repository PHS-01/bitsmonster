import BattleArena from "@/components/monsters/BattleArena";
import PageSection from "@/components/layout/PageSection";
import {
  getMonstersWithCreators,
  getMyMonsters,
} from "@/lib/supabase/monsters";
import { getCurrentUserId } from "@/lib/supabase/profiles";
import { Container } from "@mui/material";

export const metadata = {
  title: "Arena de Batalha | BitsMonster",
  description: "Coloque seus monstros à prova na arena do BitsMonster.",
};

export default async function BattlePage() {
  const userId = await getCurrentUserId();

  const [{ data: allMonsters }, { data: myMonsters }] = await Promise.all([
    getMonstersWithCreators(),
    userId ? getMyMonsters() : Promise.resolve({ data: [] }),
  ]);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, sm: 5 } }}>
      <PageSection
        title="Arena de Batalha"
        subtitle="Escolha sua criatura e enfrente um oponente aleatório."
      >
        <BattleArena
          allMonsters={allMonsters}
          myMonsters={myMonsters}
          userId={userId}
        />
      </PageSection>
    </Container>
  );
}
