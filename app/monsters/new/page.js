import MonsterForm from "@/components/monsters/MonsterForm";
import { Container } from "@mui/material";

export const metadata = {
  title: "Novo monstro | BitsMonster",
  description: "Crie uma criatura personalizada para usar nas batalhas.",
};

export default function NewMonsterPage() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, sm: 5 } }}>
      <MonsterForm mode="create" />
    </Container>
  );
}