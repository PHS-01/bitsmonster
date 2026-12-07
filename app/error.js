"use client";

import ExpandableButton from "@/components/ui/buttons/ExpandableButton";
import SurfaceCard from "@/components/ui/surfaces/SurfaceCard";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ErrorIcon from "@mui/icons-material/Error";
import RefreshIcon from "@mui/icons-material/Refresh";
import { Box, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { useEffect } from "react";

export default function AppError({ error, reset }) {
  useEffect(() => {
    console.error("Erro na aplicação:", error);
  }, [error]);

  return (
    <Box
      sx={{
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      <SurfaceCard
        centered
        sx={{
          p: { xs: 3.5, sm: 5 },
          maxWidth: 460,
          width: "100%",
          gap: 2,
        }}
      >
        <Box
          className="error-badge"
          sx={(theme) => {
            const errorColor = theme.palette.error.main;

            return {
              width: 76,
              height: 76,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: errorColor,
              bgcolor: alpha(errorColor, 0.12),
              border: "2px solid",
              borderColor: alpha(errorColor, 0.45),
              "--badge-shadow": `0 0 24px ${alpha(errorColor, 0.25)}`,
              boxShadow: "var(--badge-shadow)",
            };
          }}
        >
          <ErrorIcon sx={{ fontSize: 40 }} />
        </Box>

        <Box sx={{ width: "100%" }}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 800 }}>
            Algo deu errado
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Não foi possível carregar as informações no momento. Verifique sua
            conexão ou tente novamente.
          </Typography>

          {error?.message && (
            <Typography
              variant="caption"
              className="error-message-box"
              sx={{
                mt: 1.5,
                px: 1.5,
                py: 0.75,
                borderRadius: 1.5,
                bgcolor: "action.hover",
                color: "error.main",
                display: "block",
                wordBreak: "break-word",
                fontFamily: "monospace",
              }}
            >
              {error.message}
            </Typography>
          )}
        </Box>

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
      </SurfaceCard>
    </Box>
  );
}
