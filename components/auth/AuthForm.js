"use client";

import FolderCard from "@/components/ui/cards/FolderCard";
import FormBuilder from "@/components/ui/inputs/FormBuilder";
import { createClient } from "@/lib/supabase/client";
import LoginIcon from "@mui/icons-material/Login";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

const ERROR_MESSAGES = [
  ["invalid login credentials", "E-mail ou senha incorretos."],
  [
    "email not confirmed",
    "Confirme seu e-mail antes de entrar (veja sua caixa de entrada).",
  ],
  ["user already registered", "Este e-mail já está cadastrado."],
  [
    "password should be at least",
    "A senha precisa ter pelo menos 6 caracteres.",
  ],
  [
    "database error saving new user",
    "Não foi possível criar o perfil. Tente outro nome de treinador.",
  ],
  ["rate limit", "Muitas tentativas. Aguarde um pouco e tente de novo."],
];

function traduzirErro(message = "") {
  const found = ERROR_MESSAGES.find(([en]) =>
    message.toLowerCase().includes(en),
  );
  return found ? found[1] : message || "Algo deu errado. Tente novamente.";
}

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
  const [supabase] = useState(() => createClient());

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
      const cleanEmail = email.trim();

      if (isSignUp) {
        const name = username.trim();

        const { data: existing } = await supabase
          .from("profiles")
          .select("id")
          .eq("username", name)
          .maybeSingle();

        if (existing) {
          setError("Esse nome de treinador já está em uso.");
          return;
        }

        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: { data: { username: name } },
        });

        if (error) throw error;

        if (data.user && data.user.identities?.length === 0) {
          setError("Este e-mail já está cadastrado.");
          return;
        }

        if (!data.session) {
          setSuccess(
            "Conta criada! Enviamos um link de confirmação para o seu e-mail.",
          );
          setTab("login");
          return;
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });
        if (error) throw error;
      }

      router.push(next);
      router.refresh();
    } catch (err) {
      setError(traduzirErro(err.message));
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
        submitIcon={
          isSignUp ? (
            <PersonAddIcon />
          ) : (
            <LoginIcon />
          )
        }
        loading={loading}
        error={error}
        success={success}
      />
    </FolderCard>
  );
}
