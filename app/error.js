"use client";

import ExpandableButton from "@/components/ui/buttons/ExpandableButton";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ErrorIcon from "@mui/icons-material/Error";
import RefreshIcon from "@mui/icons-material/Refresh";
import { Box, Paper, Typography } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import { useEffect } from "react";

export default function AppError({ error, reset }) {
  const theme = useTheme();
  const isPixelated = theme.custom?.pixelated ?? false;
  const isColored = theme.custom?.coloredStats ?? true;
  const hasGlow = theme.custom?.elementalGlow ?? false;
  const isLightPixel = isPixelated && theme.palette.mode === "light";

  useEffect(() => {
    console.error("Erro na aplicação:", error);
  }, [error]);

  const accentColor = !isColored
    ? theme.palette.text.primary
    : theme.palette.error.main;

  return (
    <Box
      sx={{
        position: "relative",
        zIndex: 1,
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3.5, sm: 5 },
          maxWidth: 460,
          width: "100%",
          borderRadius: isPixelated ? 0 : 4,
          border: isPixelated ? "2px solid" : "1px solid",
          borderColor: isLightPixel ? "text.primary" : "divider",
          bgcolor: "background.paper",
          ...(isLightPixel && {
            boxShadow: `4px 4px 0px ${theme.palette.text.primary}`,
          }),
          ...(isPixelated &&
            !isLightPixel && {
              boxShadow: "4px 4px 0px #040804",
            }),
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 2,
        }}
      >
        {/* Emblema de alerta */}
        <Box
          sx={{
            width: 76,
            height: 76,
            borderRadius: isPixelated ? 0 : "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: accentColor,
            bgcolor: alpha(accentColor, 0.12),
            border: "2px solid",
            borderColor: isLightPixel
              ? "text.primary"
              : alpha(accentColor, 0.45),
            ...(!isPixelated &&
              hasGlow && {
                boxShadow: `0 0 24px ${alpha(accentColor, 0.25)}`,
              }),
          }}
        >
          <ErrorIcon sx={{ fontSize: 40 }} />
        </Box>

        <Box sx={{ width: "100%" }}>
          <Typography variant="h5" fontWeight={800} gutterBottom>
            Algo deu errado
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Não foi possível carregar as informações no momento. Verifique sua
            conexão ou tente novamente.
          </Typography>

          {error?.message && (
            <Typography
              variant="caption"
              sx={{
                mt: 1.5,
                px: 1.5,
                py: 0.75,
                borderRadius: isPixelated ? 0 : 1.5,
                border: isPixelated ? "1px solid" : "none",
                borderColor: isLightPixel ? "text.primary" : "divider",
                bgcolor: "action.hover",
                color: accentColor,
                display: "block",
                wordBreak: "break-word",
                fontFamily: isPixelated ? "inherit" : "monospace",
              }}
            >
              {error.message}
            </Typography>
          )}
        </Box>

        {/* Ações compactas que expandem no hover */}
        <Box
          sx={{
            mt: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 1.5,
          }}
        >
          <ExpandableButton href="/" label="Voltar">
            <ArrowBackIcon />
          </ExpandableButton>

          <ExpandableButton
            onClick={() => reset()}
            label="Tentar novamente"
            color="primary"
          >
            <RefreshIcon />
          </ExpandableButton>
        </Box>
      </Paper>
    </Box>
  );
}
