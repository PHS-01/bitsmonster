"use client";

import ExploreOffIcon from "@mui/icons-material/ExploreOff";
import { Box, Button, Paper, Typography } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import Link from "next/link";

export default function NotFound() {
  const theme = useTheme();
  const isPixelated = theme.custom?.pixelated ?? false;
  const hasGlow = theme.custom?.elementalGlow ?? false;
  const isLightPixel = isPixelated && theme.palette.mode === "light";

  return (
    <Box
      sx={{
        position: "relative",
        zIndex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "60vh",
      }}
    >
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, sm: 5 },
          maxWidth: 480,
          width: "100%",
          textAlign: "center",
          bgcolor: "background.paper",
          border: isPixelated ? "2px solid" : "1px solid",
          borderColor: isLightPixel ? "text.primary" : "divider",
          borderRadius: isPixelated ? 0 : 2,
          ...(isLightPixel && {
            boxShadow: `4px 4px 0px ${theme.palette.text.primary}`,
          }),
          ...(isPixelated &&
            !isLightPixel && {
              boxShadow: "4px 4px 0px #040804",
            }),
          ...(!isPixelated &&
            hasGlow && {
              boxShadow: `0 0 24px ${alpha(theme.palette.primary.main, 0.1)}`,
            }),
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2,
        }}
      >
        <ExploreOffIcon sx={{ fontSize: 56, color: "primary.main" }} />

        <Typography variant="h2" fontWeight="bold" color="primary.main">
          404
        </Typography>

        <Typography variant="h5" fontWeight="bold">
          Página Não Encontrada
        </Typography>

        <Button
          component={Link}
          href="/"
          variant="contained"
          color="primary"
          size="large"
        >
          Voltar para o Início
        </Button>
      </Paper>
    </Box>
  );
}
