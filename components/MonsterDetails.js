"use client";

import ExpandableButton from "@/components/ui/buttons/ExpandableButton";
import { getElementConfig } from "@/lib/elements";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PersonIcon from "@mui/icons-material/Person";
import ScaleIcon from "@mui/icons-material/Scale";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import StraightenIcon from "@mui/icons-material/Straighten";
import {
  Box,
  Chip,
  Divider,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import { useState } from "react";

const STAT_MAX = 150;

const STAT_CONFIG = [
  { key: "hp", label: "HP", color: "success" },
  { key: "attack", label: "Ataque", color: "error" },
  { key: "defense", label: "Defesa", color: "info" },
  { key: "speed", label: "Velocidade", color: "warning" },
];

function formatMeasure(value, unit) {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "number") {
    return `${String(value).replace(".", ",")} ${unit}`;
  }
  return String(value);
}

export default function MonsterDetails({ monster }) {
  const [imgError, setImgError] = useState(false);
  const theme = useTheme();

  const element = getElementConfig(monster.type);
  const ElementIcon = element.Icon;
  const elementColor = theme.palette.elements?.[element.key] || element.color;

  const hasGlow = theme.custom?.elementalGlow ?? true;
  const coloredStats = theme.custom?.coloredStats ?? true;
  const isPixelated = theme.custom?.pixelated ?? false;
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
    overflow: "hidden",
    ...(isPixelated && { boxShadow: pixelShadow }),
  };

  const imageSrc = monster.image_url || monster.sprite_url || monster.image;
  const showImage = Boolean(imageSrc) && !imgError;

  const isSystem = !monster.user_id;
  const creatorName = isSystem
    ? "Sistema"
    : monster.profiles?.username || "Treinador";

  const heightValue = formatMeasure(monster.height ?? monster.altura, "m");
  const weightValue = formatMeasure(monster.weight ?? monster.peso, "kg");

  return (
    <Box
      sx={{
        position: "relative",
        zIndex: 1,
        display: "flex",
        flexDirection: "column",
        gap: 3,
      }}
    >
      {/* Botão colapsável de voltar */}
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <ExpandableButton href="/monsters" label="Voltar">
          <ArrowBackIcon />
        </ExpandableButton>
      </Box>

      {/* Linha superior: Card quadrado da foto + Card de informações base */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "stretch",
          gap: 3,
        }}
      >
        {/* Card 1: Foto */}
        <Paper
          elevation={0}
          sx={{
            ...cardSx,
            width: { xs: "100%", md: 320 },
            minHeight: { xs: 250, md: 320 },
            flexShrink: 0,
            display: "flex",
          }}
        >
          <Box
            sx={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              p: 3,
              background: hasGlow
                ? `radial-gradient(circle at center, ${alpha(elementColor, 0.18)} 0%, transparent 72%)`
                : alpha(elementColor, 0.08),
            }}
          >
            {showImage ? (
              <Box
                component="img"
                src={imageSrc}
                alt={monster.name}
                onError={() => setImgError(true)}
                sx={{
                  maxHeight: 210,
                  maxWidth: "85%",
                  objectFit: "contain",
                  imageRendering: isPixelated ? "pixelated" : "auto",
                }}
              />
            ) : (
              <Box
                sx={{
                  width: 112,
                  height: 112,
                  borderRadius: isPixelated ? 0 : "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: isPixelated ? "2px dashed" : "1px dashed",
                  borderColor: alpha(elementColor, 0.65),
                  bgcolor: alpha(elementColor, 0.1),
                  color: elementColor,
                }}
              >
                <ElementIcon sx={{ fontSize: 54 }} />
              </Box>
            )}
          </Box>
        </Paper>

        {/* Card 2: Informações base */}
        <Paper
          elevation={0}
          sx={{
            ...cardSx,
            flex: 1,
            p: { xs: 3, sm: 4 },
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 2,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 1.5,
            }}
          >
            <Chip
              icon={
                <ElementIcon
                  sx={{ fontSize: 18, color: `${elementColor} !important` }}
                />
              }
              label={element.label}
              sx={{
                fontWeight: 700,
                bgcolor: alpha(elementColor, 0.12),
                color: "text.primary",
                border: isPixelated ? "2px solid" : "1px solid",
                borderColor: isLightPixel
                  ? "text.primary"
                  : alpha(elementColor, 0.5),
                borderRadius: isPixelated ? 0 : undefined,
              }}
            />

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.75,
                color: "text.secondary",
              }}
            >
              {isSystem ? (
                <SmartToyIcon sx={{ fontSize: 18 }} />
              ) : (
                <PersonIcon sx={{ fontSize: 18 }} />
              )}
              <Typography variant="body2" fontWeight={600}>
                {creatorName}
              </Typography>
            </Box>
          </Box>

          <Typography
            variant="h3"
            fontWeight={800}
            sx={{
              fontSize: isPixelated
                ? { xs: "1.35rem", sm: "1.75rem" }
                : { xs: "1.75rem", sm: "2.25rem" },
              lineHeight: 1.25,
              wordBreak: "break-word",
            }}
          >
            {monster.name}
          </Typography>

          {/* Medidas físicas: Altura e Peso */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: 1.5,
            }}
          >
            <Box
              sx={{
                px: 2,
                py: 1.25,
                bgcolor: "action.hover",
                border: isPixelated ? "2px solid" : "1px solid",
                borderColor,
                borderRadius: isPixelated ? 0 : 1.5,
                display: "flex",
                alignItems: "center",
                gap: 1.25,
              }}
            >
              <StraightenIcon
                sx={{ fontSize: 20, color: "primary.main", flexShrink: 0 }}
              />
              <Box>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  fontWeight={700}
                  sx={{ display: "block", textTransform: "uppercase" }}
                >
                  Altura
                </Typography>
                <Typography variant="body2" fontWeight={800}>
                  {heightValue}
                </Typography>
              </Box>
            </Box>

            <Box
              sx={{
                px: 2,
                py: 1.25,
                bgcolor: "action.hover",
                border: isPixelated ? "2px solid" : "1px solid",
                borderColor,
                borderRadius: isPixelated ? 0 : 1.5,
                display: "flex",
                alignItems: "center",
                gap: 1.25,
              }}
            >
              <ScaleIcon
                sx={{ fontSize: 20, color: "primary.main", flexShrink: 0 }}
              />
              <Box>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  fontWeight={700}
                  sx={{ display: "block", textTransform: "uppercase" }}
                >
                  Peso
                </Typography>
                <Typography variant="body2" fontWeight={800}>
                  {weightValue}
                </Typography>
              </Box>
            </Box>
          </Box>

          <Divider sx={{ borderColor }} />

          <Box>
            <Typography
              variant="caption"
              color="text.secondary"
              fontWeight={700}
              sx={{ display: "block", mb: 0.5, textTransform: "uppercase" }}
            >
              Descrição
            </Typography>
            <Typography
              variant="body1"
              color={monster.description ? "text.primary" : "text.secondary"}
              sx={{ lineHeight: 1.65 }}
            >
              {monster.description ||
                "Nenhuma descrição informada para esta criatura."}
            </Typography>
          </Box>
        </Paper>
      </Box>

      {/* Card 3: Atributos */}
      <Paper elevation={0} sx={{ ...cardSx, p: { xs: 3, sm: 4 } }}>
        <Typography variant="h5" fontWeight={800} sx={{ mb: 2.5 }}>
          Atributos
        </Typography>

        <Stack spacing={2}>
          {STAT_CONFIG.map(({ key, label, color }) => {
            const value = Number(monster[key] ?? 0);
            const percentage = Math.min(
              100,
              Math.round((value / STAT_MAX) * 100),
            );

            return (
              <Box key={key}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 0.75,
                  }}
                >
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    fontWeight={700}
                  >
                    {label}
                  </Typography>
                  <Typography variant="body2" fontWeight={800}>
                    {value}
                  </Typography>
                </Box>

                <LinearProgress
                  variant="determinate"
                  value={percentage}
                  color={coloredStats ? color : "inherit"}
                  sx={{ height: 10 }}
                />
              </Box>
            );
          })}
        </Stack>
      </Paper>
    </Box>
  );
}
