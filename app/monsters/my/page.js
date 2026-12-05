import PageSection from "@/components/layout/PageSection";
import MonsterCatalog from "@/components/monsters/MonsterCatalog";
import ExpandableButton from "@/components/ui/buttons/ExpandableButton";
import { getUserMonsters } from "@/lib/supabase/monsters";
import { createClient } from "@/lib/supabase/server";
import AddIcon from "@mui/icons-material/Add";
import { Container } from "@mui/material";
import { redirect } from "next/navigation";

export const metadata = {
    title: "Meus Monstros | BitsMonster",
    description: "Gerencie suas criaturas personalizadas no BitsMonster.",
};

export default async function MyMonstersPage() {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        redirect("/auth?next=/monsters/my");
    }

    const monstersPromise = getUserMonsters(user.id);

    const createButton = (
        <ExpandableButton href="/monsters/new" label="Novo monstro" size="large">
            <AddIcon />
        </ExpandableButton>
    );

    return (
        <Container maxWidth="lg" sx={{ py: { xs: 3, sm: 5 } }}>
            <PageSection title="Meus Monstros" subtitle="Gerencie suas criaturas personalizadas." action={createButton}>
                <MonsterCatalog
                    monstersPromise={monstersPromise}
                    emptyTitle="Você ainda não criou nenhum monstro"
                    emptyDescription="Crie sua primeira criatura personalizada para usar nas batalhas da arena."
                    emptyAction={createButton}
                />
            </PageSection>
        </Container>
    );
}
