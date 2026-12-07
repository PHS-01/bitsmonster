"use client";

import FolderCard from "@/components/ui/cards/FolderCard";
import FormBuilder from "@/components/ui/inputs/FormBuilder";
import { signIn, signUp } from "@/lib/supabase/actionsAuth";
import LoginIcon from "@mui/icons-material/Login";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

const AUTH_TABS = [
  {
    value: "login",
    label: "Entrar",
    icon: <LoginIcon fontSize="small" />,
    headerIcon: <LoginIcon fontSize="medium" />,
    title: "Bem-vindo de volta, treinador",
  },
  {
    value: "signup",
    label: "Criar conta",
    icon: <PersonAddIcon fontSize="small" />,
    headerIcon: <PersonAddIcon fontSize="medium" />,
    title: "Crie sua conta de treinador",
  },
];

export default function AuthForm({ next = "/" }) {
  const router = useRouter();

  const [tab, setTab] = useState("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const isSignUp = tab === "signup";

  const fields = useMemo(
    () => [
      ...(isSignUp
        ? [
            {
              name: "username",
              label: "Nome de treinador",
              required: true,
              helperText: "3 a 20 caracteres: letras, números ou _",
              validate: (val) =>
                !/^[a-zA-Z0-9_]{3,20}$/.test(val.trim())
                  ? "Use de 3 a 20 caracteres (letras, números ou _)."
                  : null,
            },
          ]
        : []),
      {
        name: "email",
        label: "E-mail",
        type: "email",
        required: true,
        autoComplete: "email",
      },
      {
        name: "password",
        label: "Senha",
        type: "password",
        required: true,
        autoComplete: isSignUp ? "new-password" : "current-password",
        helperText: isSignUp ? "Mínimo de 6 caracteres" : undefined,
      },
    ],
    [isSignUp],
  );

  function handleTabChange(nextTab) {
    setTab(nextTab);
    setError("");
    setSuccess("");
  }

  async function handleSubmit({ username, email, password }) {
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const result = isSignUp
        ? await signUp(email, password, username)
        : await signIn(email, password);

      if (result?.error) {
        setError(result.error);
        return;
      }

      if (result?.needsEmailConfirmation) {
        setSuccess(
          "Conta criada! Enviamos um link de confirmação para o seu e-mail.",
        );
        setTab("login");
        return;
      }

      router.push(next);
      router.refresh();
    } catch {
      setError("Algo deu errado. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <FolderCard
      tabs={AUTH_TABS}
      value={tab}
      onChange={handleTabChange}
      disabled={loading}
      sx={{ mt: { xs: 2, sm: 5 }, px: { xs: 1.5, sm: 0 } }}
    >
      <FormBuilder
        key={tab}
        fields={fields}
        onSubmit={handleSubmit}
        submitLabel={isSignUp ? "Criar conta" : "Entrar"}
        submitIcon={isSignUp ? <PersonAddIcon /> : <LoginIcon />}
        loading={loading}
        error={error}
        success={success}
      />
    </FolderCard>
  );
}
