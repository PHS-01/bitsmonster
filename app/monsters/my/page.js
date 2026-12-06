import PageSection from "@/components/layout/PageSection";
import MonsterCatalog from "@/components/monsters/MonsterCatalog";
import ExpandableButton from "@/components/ui/buttons/ExpandableButton";
import { getMyMonsters } from "@/lib/supabase/monsters";
import AddIcon from "@mui/icons-material/Add";
import { Container } from "@mui/material";

export const metadata = {
  title: "Meus Monstros | BitsMonster",
  description: "Gerencie suas criaturas personalizadas no BitsMonster.",
};

export default function MyMonstersPage() {
  const monstersPromise = getMyMonsters().then(({ data, error }) => ({
    monsters: data,
    error,
  }));

  const createButton = (
    <ExpandableButton href="/monsters/new" label="Novo monstro" size="large">
      <AddIcon />
    </ExpandableButton>
  );

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, sm: 5 } }}>
      <PageSection
        title="Meus Monstros"
        subtitle="Gerencie suas criaturas personalizadas."
        action={createButton}
      >
        <MonsterCatalog
          monstersPromise={monstersPromise}
          showOwnerActions
          emptyTitle="Você ainda não criou nenhum monstro"
          emptyDescription="Crie sua primeira criatura personalizada para usar nas batalhas da arena."
          emptyAction={createButton}
        />
      </PageSection>
    </Container>
  );
}