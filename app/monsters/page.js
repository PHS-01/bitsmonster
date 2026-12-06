import PageSection from "@/components/layout/PageSection";
import MonsterCatalog from "@/components/monsters/MonsterCatalog";
import { getMonstersWithCreators } from "@/lib/supabase/monsters";
import { Container } from "@mui/material";

export const metadata = {
  title: "Catálogo de Monstros | BitsMonster",
  description: "Explore, pesquise e filtre todos os monstros cadastrados.",
};

export default function MonstersPage() {
  const monstersPromise = getMonstersWithCreators().then(({ data, error }) => ({
    monsters: data,
    error,
  }));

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
