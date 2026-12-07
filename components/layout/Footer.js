"use client";

import AnimatedIconButton from "@/components/ui/buttons/AnimatedIconButton";
import BrandLogo from "@/components/ui/display/BrandLogo";
import GitHubIcon from "@mui/icons-material/GitHub";
import { Box, Container, Divider, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box
      component="footer"
      className="app-footer"
      sx={{
        mt: "auto",
        bgcolor: "background.paper",
        borderTop: "1px solid",
        borderColor: "divider",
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
            <BrandLogo sx={{ mb: 0.5 }} />
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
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
            <GitHubIcon />
          </AnimatedIconButton>
        </Box>

        <Divider sx={{ my: 2.5 }} />

        <Typography
          variant="caption"
          sx={{
            display: "block",
            color: "text.secondary",
            textAlign: { xs: "left", sm: "center" },
          }}
        >
          © {new Date().getFullYear()} BitsMonster — Projeto Acadêmico
          Full-Stack.
        </Typography>
      </Container>
    </Box>
  );
}
