"use client";

import MonsterSprite from "@/components/ui/display/MonsterSprite";
import SurfaceCard from "@/components/ui/surfaces/SurfaceCard";
import { getElementConfig } from "@/lib/elements";
import { Box, TextField } from "@mui/material";
import { alpha } from "@mui/material/styles";

const VALID_URL = /^(https?:\/\/|\/)/i;

export default function ImagePreviewInput({
  value = "",
  onChange,
  type,
  name = "monstro",
  label = "URL da imagem",
  placeholder = "https://...",
  hideInput = false,
}) {
  const element = getElementConfig(type);
  const trimmed = value.trim();
  const invalid = trimmed !== "" && !VALID_URL.test(trimmed);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <SurfaceCard
        sx={{
          width: { xs: "100%", md: 320 },
          minHeight: { xs: 250, md: 320 },
          p: 0,
          display: "flex",
          overflow: "hidden",
        }}
      >
        <Box
          sx={(theme) => {
            const elColor =
              theme.palette.elements?.[element.key] || element.color;
            return {
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              p: 3,
              background: `radial-gradient(circle at center, ${alpha(elColor, 0.18)} 0%, transparent 72%)`,
            };
          }}
        >
          <MonsterSprite
            src={invalid ? undefined : trimmed || undefined}
            alt={name}
            type={type}
            size={210}
            fallbackSize={112}
          />
        </Box>
      </SurfaceCard>

      {!hideInput && (
        <TextField
          label={label}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          error={invalid}
          helperText={
            invalid ? "A URL deve começar com http://, https:// ou /." : " "
          }
          fullWidth
        />
      )}
    </Box>
  );
}