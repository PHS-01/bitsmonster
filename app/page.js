"use client";

import CodeIcon from "@mui/icons-material/Code";
import GitHubIcon from "@mui/icons-material/GitHub";
import PaletteIcon from "@mui/icons-material/Palette";
import SchoolIcon from "@mui/icons-material/School";
import SecurityIcon from "@mui/icons-material/Security";
import StorageIcon from "@mui/icons-material/Storage";
import { Avatar, Box, Button, Chip, Paper, Typography } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";

const TECH_STACK = [
  {
    name: "Next.js",
    role: "Framework Full-Stack",
    description:
      "Arquitetura App Router com Server e Client Components, rotas dinâmicas e estados automáticos de carregamento.",
    icon: CodeIcon,
  },
  {
    name: "Material UI",
    role: "Design System",
    description:
      "Biblioteca de componentes responsivos integrada a um motor próprio de múltiplos temas com tipografia dinâmica.",
    icon: PaletteIcon,
  },
  {
    name: "Supabase",
    role: "Backend e Autenticação",
    description:
      "Autenticação de usuários, endpoints REST gerados automaticamente e políticas de segurança Row Level Security (RLS).",
    icon: SecurityIcon,
  },
  {
    name: "PostgreSQL",
    role: "Banco de Dados Relacional",
    description:
      "Armazenamento estruturado para perfis de treinadores, tipos elementais e atributos de combate RPG.",
    icon: StorageIcon,
  },
];

const DEVELOPERS = [
  {
    name: "Pedro Henrique da Silva",
    initials: "PH",
    bio: "Sou um inspirante a desenvolvedor Full-Stack, gamedev e desing grafico. Atualmente, sou estudante no curso de BSI.",
    github: "https://github.com/PHS-01",
  },
  {
    name: "Jezreel Asaias",
    initials: "JA",
    bio: "Transformando café em código e aprendendo algo novo todos os dias. Desenvolvedor em início de carreira.",
    github: "https://github.com/Jezreel-Asaias",
  },
];

export default function HomePage() {
  const theme = useTheme();
  const isPixelated = theme.custom?.pixelated ?? false;
  const hasGlow = theme.custom?.elementalGlow ?? false;
  const isLightPixel = isPixelated && theme.palette.mode === "light";

  const borderColor = isLightPixel ? "text.primary" : "divider";
  const pixelShadow = isLightPixel
    ? `4px 4px 0px ${theme.palette.text.primary}`
    : "4px 4px 0px #040804";

  const cardSx = {
    bgcolor: "background.paper",
    border: isPixelated ? "2px solid" : "1px solid",
    borderColor,
    borderRadius: isPixelated ? 0 : 2,
    ...(isPixelated && { boxShadow: pixelShadow }),
  };

  const iconBadgeSx = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    bgcolor: "action.hover",
    color: "primary.main",
    borderRadius: isPixelated ? 0 : 1.5,
    ...(isPixelated && {
      border: "2px solid",
      borderColor,
    }),
  };

  return (
    <Box
      sx={{
        position: "relative",
        zIndex: 1,
        display: "flex",
        flexDirection: "column",
        gap: 6,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          ...cardSx,
          p: { xs: 3, sm: 5, md: 6 },
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2.5,
          ...(!isPixelated &&
            hasGlow && {
              boxShadow: `0 0 28px ${alpha(theme.palette.primary.main, 0.12)}`,
            }),
        }}
      >
        <Chip
          label="BATALHA DE MONSTROS"
          color="primary"
          variant="outlined"
          size="small"
          sx={{
            fontWeight: 700,
            letterSpacing: "0.8px",
            ...(isPixelated && {
              borderRadius: 0,
              border: "2px solid",
              borderColor: isLightPixel ? "text.primary" : "primary.main",
            }),
          }}
        />

        <Typography
          variant="h2"
          fontWeight="bold"
          color="primary.main"
          sx={{
            fontSize: isPixelated
              ? { xs: "1.35rem", sm: "1.85rem", md: "2.25rem" }
              : { xs: "2.25rem", sm: "3rem", md: "3.5rem" },
            lineHeight: isPixelated ? 1.35 : 1.2,
          }}
        >
          Bem-vindo ao BitsMonster
        </Typography>

        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ maxWidth: 640, fontSize: "1.05rem", lineHeight: 1.7 }}
        >
          Crie suas próprias criaturas, e teste em batalhas na arena.
        </Typography>
      </Paper>

      <Box component="section">
        <Box sx={{ mb: 3 }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Ferramentas e Tecnologias
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Stack utilizada para construir a aplicação da interface ao banco de
            dados/API.
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(4, 1fr)",
            },
            gap: 2.5,
          }}
        >
          {TECH_STACK.map((tech) => {
            const IconComponent = tech.icon;
            return (
              <Paper
                key={tech.name}
                elevation={0}
                sx={{
                  ...cardSx,
                  p: 3,
                  display: "flex",
                  flexDirection: "column",
                  gap: 1.5,
                  transition:
                    "border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease",
                  "&:hover": {
                    borderColor: isLightPixel ? "text.primary" : "primary.main",
                    transform: "translateY(-2px)",
                    ...(!isPixelated &&
                      hasGlow && {
                        boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.18)}`,
                      }),
                  },
                }}
              >
                <Box
                  sx={{
                    ...iconBadgeSx,
                    width: 42,
                    height: 42,
                  }}
                >
                  <IconComponent />
                </Box>

                <Box>
                  <Typography variant="h6" fontWeight="bold">
                    {tech.name}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="primary.main"
                    fontWeight={600}
                  >
                    {tech.role}
                  </Typography>
                </Box>

                <Typography variant="body2" color="text.secondary">
                  {tech.description}
                </Typography>
              </Paper>
            );
          })}
        </Box>
      </Box>

      <Box component="section">
        <Box sx={{ mb: 3 }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Desenvolvedores
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Conheça a equipe por trás do BitsMonster.
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
            gap: 3,
          }}
        >
          {DEVELOPERS.map((dev) => (
            <Paper
              key={dev.name}
              elevation={0}
              sx={{
                ...cardSx,
                p: 3,
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                alignItems: { xs: "flex-start", sm: "center" },
                gap: 2.5,
              }}
            >
              <Avatar
                sx={{
                  width: 64,
                  height: 64,
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                  fontWeight: 700,
                  fontSize: "1.25rem",
                  borderRadius: isPixelated ? 0 : "50%",
                  ...(isPixelated && {
                    border: "2px solid",
                    borderColor,
                  }),
                }}
              >
                {dev.initials}
              </Avatar>

              <Box sx={{ flex: 1 }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 1,
                    mb: 0.5,
                  }}
                >
                  <Typography variant="h6" fontWeight="bold">
                    {dev.name}
                  </Typography>
                </Box>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 1.5 }}
                >
                  {dev.bio}
                </Typography>

                <Button
                  component="a"
                  href={dev.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="small"
                  variant="outlined"
                  startIcon={<GitHubIcon fontSize="small" />}
                >
                  Perfil no GitHub
                </Button>
              </Box>
            </Paper>
          ))}
        </Box>
      </Box>

      <Paper
        elevation={0}
        sx={{
          ...cardSx,
          p: { xs: 3, sm: 4 },
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "flex-start", sm: "center" },
          gap: 3,
        }}
      >
        <Box
          sx={{
            ...iconBadgeSx,
            p: 2,
          }}
        >
          <SchoolIcon sx={{ fontSize: 40 }} />
        </Box>

        <Box>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Projeto Acadêmico
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ lineHeight: 1.7 }}
          >
            O BitsMonster foi desenvolvido com fins acadêmicos para aplicar
            conceitos de programação web full-stack na prática — incluindo
            modelagem de banco de dados relacional, fluxos de autenticação,
            operações CRUD completas com regras de propriedade por usuário,
            design responsivo e lógica de combate por turnos.
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}
