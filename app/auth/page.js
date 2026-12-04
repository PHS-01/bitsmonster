import AuthForm from "@/components/auth/AuthForm";
import { Container } from "@mui/material";

export const metadata = {
  title: "Entrar | BitsMonster",
  description: "Entre ou crie sua conta de treinador no BitsMonster.",
};

export default async function AuthPage({ searchParams }) {
  const { next } = await searchParams;

  const safeNext =
    typeof next === "string" &&
    next.startsWith("/") &&
    !next.startsWith("//") &&
    !next.startsWith("/\\")
      ? next
      : "/";

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, sm: 5 }  }}>
      <AuthForm next={safeNext} />
    </Container>
  );
}
