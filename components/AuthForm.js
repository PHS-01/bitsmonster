"use client";

import { createClient } from "@/lib/supabase/client";
import KeyboardCapslockIcon from "@mui/icons-material/KeyboardCapslock";
import LoginIcon from "@mui/icons-material/Login";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import {
  Alert,
  Box,
  Button,
  IconButton,
  InputAdornment,
  Paper,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import { useRouter } from "next/navigation";
import { useState } from "react";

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

export default function AuthForm({ next = "/" }) {
  const router = useRouter();
  const theme = useTheme();
  const [supabase] = useState(() => createClient());

  const isPixelated = theme.custom?.pixelated ?? false;
  const isColored = theme.custom?.coloredStats ?? true;
  const isLightPixel = isPixelated && theme.palette.mode === "light";
  const radius = theme.shape.borderRadius;
  const borderColor = isLightPixel ? "text.primary" : "divider";

  const [tab, setTab] = useState("login");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [capsLockOn, setCapsLockOn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const isSignUp = tab === "signup";

  const folderTabSx = {
    flex: 1,
    minHeight: 48,
    borderTopLeftRadius: radius,
    borderTopRightRadius: radius,
    border: isPixelated ? "2px solid" : "1px solid",
    borderColor,
    borderBottom: "none",
    bgcolor: "action.hover",
    color: "text.secondary",
    fontWeight: 600,
    textTransform: "none",
    fontSize: "0.95rem",
    transition: "background-color 0.2s ease, color 0.2s ease",
    "&:hover": {
      bgcolor: "action.selected",
      color: "text.primary",
    },
    "&.Mui-selected": {
      bgcolor: "background.paper",
      color: "primary.main",
      fontWeight: 700,
      position: "relative",
      zIndex: 2,
    },
  };

  const alertSx = {
    borderRadius: isPixelated ? 0 : undefined,
    ...(isPixelated && {
      border: "2px solid",
      borderColor,
    }),
    ...(!isColored && {
      bgcolor: "background.default",
      color: "text.primary",
      "& .MuiAlert-icon": {
        color: "text.primary",
      },
    }),
  };

  function handleTabChange(_event, value) {
    if (!value || value === tab) return;
    setTab(value);
    setShowPassword(false);
    setCapsLockOn(false);
    setError("");
    setSuccess("");
  }

  function checkCapsLock(event) {
    if (typeof event.getModifierState === "function") {
      setCapsLockOn(event.getModifierState("CapsLock"));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const cleanEmail = email.trim();

      if (isSignUp) {
        const name = username.trim();

        if (!/^[a-zA-Z0-9_]{3,20}$/.test(name)) {
          setError(
            "O nome de treinador deve ter de 3 a 20 caracteres (letras, números ou _).",
          );
          return;
        }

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
          setPassword("");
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
    <Box
      sx={{
        position: "relative",
        zIndex: 1,
        maxWidth: 480,
        mx: "auto",
        mt: { xs: 2, sm: 5 },
        px: { xs: 1.5, sm: 0 },
      }}
    >
      {/* Abas externas estilo pasta com linha de destaque */}
      <Tabs
        value={tab}
        onChange={handleTabChange}
        sx={{
          minHeight: 48,
          "& .MuiTabs-flexContainer": {
            gap: 0.75,
          },
          "& .MuiTabs-indicator": {
            height: 3,
            borderRadius: isPixelated ? 0 : "3px 3px 0 0",
            zIndex: 3,
          },
        }}
      >
        <Tab
          icon={<LoginIcon fontSize="small" />}
          iconPosition="start"
          label="Entrar"
          value="login"
          disabled={loading}
          sx={folderTabSx}
        />
        <Tab
          icon={<PersonAddIcon fontSize="small" />}
          iconPosition="start"
          label="Criar conta"
          value="signup"
          disabled={loading}
          sx={folderTabSx}
        />
      </Tabs>

      {/* Corpo da pasta */}
      <Paper
        elevation={0}
        sx={{
          position: "relative",
          zIndex: 1,
          mt: isPixelated ? "-2px" : "-1px",
          p: { xs: 3, sm: 4.5 },
          border: isPixelated ? "2px solid" : "1px solid",
          borderColor,
          borderRadius: isPixelated ? 0 : `0 0 ${radius}px ${radius}px`,
          bgcolor: "background.paper",
          overflow: "hidden",
          ...(isLightPixel && {
            boxShadow: `4px 4px 0px ${theme.palette.text.primary}`,
          }),
          ...(isPixelated &&
            !isLightPixel && {
              boxShadow: "4px 4px 0px #040804",
            }),
          ...(!isPixelated &&
            theme.palette.mode === "dark" && {
              boxShadow: `0 0 24px ${alpha(theme.palette.primary.main, 0.08)}`,
            }),
        }}
      >
        {/* Folha animada (efeito de virar página de livro) */}
        <Box
          key={tab}
          sx={{
            transformOrigin: "left center",
            animation: `${isSignUp ? "pageTurnForward" : "pageTurnBackward"} 0.38s cubic-bezier(0.22, 1, 0.36, 1)`,
            "@keyframes pageTurnForward": {
              "0%": {
                opacity: 0,
                transform:
                  "perspective(1000px) rotateY(22deg) translateX(14px)",
              },
              "100%": {
                opacity: 1,
                transform: "perspective(1000px) rotateY(0deg) translateX(0)",
              },
            },
            "@keyframes pageTurnBackward": {
              "0%": {
                opacity: 0,
                transform:
                  "perspective(1000px) rotateY(-22deg) translateX(-14px)",
              },
              "100%": {
                opacity: 1,
                transform: "perspective(1000px) rotateY(0deg) translateX(0)",
              },
            },
          }}
        >
          {/* Ícone minimalista + Título */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              mb: 3,
              gap: 1.25,
            }}
          >
            <Box
              sx={{
                width: 52,
                height: 52,
                borderRadius: isPixelated ? 0 : "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "transparent",
                color: "text.primary",
                border: isPixelated ? "2px solid" : "1px solid",
                borderColor,
              }}
            >
              {isSignUp ? (
                <PersonAddIcon fontSize="medium" />
              ) : (
                <LoginIcon fontSize="medium" />
              )}
            </Box>

            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              {isSignUp
                ? "Crie sua conta de treinador"
                : "Bem-vindo de volta, treinador"}
            </Typography>
          </Box>

          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ display: "flex", flexDirection: "column", gap: 2.25 }}
          >
            {error && (
              <Alert severity="error" sx={alertSx}>
                {error}
              </Alert>
            )}
            {success && (
              <Alert severity="success" sx={alertSx}>
                {success}
              </Alert>
            )}

            {isSignUp && (
              <TextField
                label="Nome de treinador"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                disabled={loading}
                helperText="3 a 20 caracteres: letras, números ou _"
              />
            )}

            <TextField
              label="E-mail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
              autoComplete="email"
            />

            <TextField
              label="Senha"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={checkCapsLock}
              onKeyUp={checkCapsLock}
              onClick={checkCapsLock}
              onBlur={() => setCapsLockOn(false)}
              required
              disabled={loading}
              autoComplete={isSignUp ? "new-password" : "current-password"}
              helperText={
                capsLockOn || isSignUp ? (
                  <Box
                    component="span"
                    sx={{ display: "flex", flexDirection: "column", gap: 0.25 }}
                  >
                    {capsLockOn && (
                      <Box
                        component="span"
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 0.5,
                          color: !isColored ? "text.primary" : "warning.main",
                          fontWeight: 600,
                        }}
                      >
                        <KeyboardCapslockIcon sx={{ fontSize: 16 }} />
                        Caps Lock ativado
                      </Box>
                    )}
                    {isSignUp && (
                      <Box component="span">Mínimo de 6 caracteres</Box>
                    )}
                  </Box>
                ) : undefined
              }
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword((prev) => !prev)}
                        onMouseDown={(e) => e.preventDefault()}
                        edge="end"
                        disabled={loading}
                        aria-label={
                          showPassword ? "Ocultar senha" : "Mostrar senha"
                        }
                        sx={{
                          borderRadius: isPixelated ? 0 : undefined,
                          color: showPassword
                            ? "primary.main"
                            : "text.disabled",
                          transition: "color 0.2s ease, transform 0.2s ease",
                          "&:hover": {
                            color: showPassword
                              ? "primary.dark"
                              : "text.secondary",
                            transform: "scale(1.08)",
                          },
                        }}
                      >
                        {showPassword ? <Visibility /> : <VisibilityOff />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              loading={loading}
              sx={{ mt: 0.5 }}
            >
              {isSignUp ? "Criar conta" : "Entrar"}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
