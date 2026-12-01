"use client";

import AnimatedIconButton from "@/components/ui/buttons/AnimatedIconButton";
import CatchingPokemonIcon from "@mui/icons-material/CatchingPokemon";
import GitHubIcon from "@mui/icons-material/GitHub";
import { Box, Container, Divider, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";

export default function Footer() {
  const theme = useTheme();
  const isPixelated = theme.custom?.pixelated ?? false;
  const isLightPixel = isPixelated && theme.palette.mode === "light";

  return (
    <Box
      component="footer"
      sx={{
        position: "relative",
        zIndex: 1,
        mt: "auto",
        bgcolor: "background.paper",
        borderTop: isPixelated ? "2px solid" : "1px solid",
        borderColor: isLightPixel ? "text.primary" : "divider",
        py: 3.5,
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            gap: 2,
          }}
        >
          <Box>
            <Box
              sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}
            >
              <CatchingPokemonIcon color="primary" fontSize="small" />
              <Typography
                variant="h6"
                fontWeight="bold"
                color="primary.main"
                sx={{ lineHeight: 1.2 }}
              >
                BitsMonster
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Crie monstros personalizados e batalhe na arena.
            </Typography>
          </Box>

          <AnimatedIconButton
            component="a"
            href="https://github.com/PHS-01/bitsmonster"
            target="_blank"
            rel="noopener noreferrer"
            size="small"
            tooltip="Repositório do Projeto"
            aria-label="Repositório no GitHub"
          >
            <GitHubIcon fontSize="small" />
          </AnimatedIconButton>
        </Box>

        <Divider
          sx={{
            my: 2.5,
            ...(isLightPixel && { borderColor: "text.primary" }),
          }}
        />

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "block", textAlign: { xs: "left", sm: "center" } }}
        >
          © {new Date().getFullYear()} BitsMonster — Projeto Acadêmico
          Full-Stack.
        </Typography>
      </Container>
    </Box>
  );
}
