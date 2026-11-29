"use client";

import { getElementConfig } from "@/lib/elements";
import PersonIcon from "@mui/icons-material/Person";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import Link from "next/link";
import { useState } from "react";

const STAT_MAX = 150;

const STAT_CONFIG = [
  { key: "hp", label: "HP", color: "success" },
  { key: "attack", label: "Ataque", color: "error" },
  { key: "defense", label: "Defesa", color: "info" },
  { key: "speed", label: "Velocidade", color: "warning" },
];

export default function MonsterCard({ monster }) {
  const [imgError, setImgError] = useState(false);
  const theme = useTheme();

  const element = getElementConfig(monster.type);
  const ElementIcon = element.Icon;
  const elementColor = theme.palette.elements?.[element.key] || element.color;

  const hasGlow = theme.custom?.elementalGlow ?? true;
  const hasElementalHover = theme.custom?.elementalHover ?? true;
  const coloredStats = theme.custom?.coloredStats ?? true;
  const isPixelated = theme.custom?.pixelated ?? false;
  const isLightPixel = isPixelated && theme.palette.mode === "light";

  const imageSrc = monster.image_url || monster.sprite_url || monster.image;
  const showImage = Boolean(imageSrc) && !imgError;

  const isSystem = !monster.user_id;
  const creatorName = isSystem
    ? "Sistema"
    : monster.profiles?.username || "Treinador";

  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.paper",
        ...(hasElementalHover && {
          "&:hover": {
            borderColor: isLightPixel ? "text.primary" : elementColor,
            boxShadow: isPixelated
              ? `4px 4px 0px ${isLightPixel ? theme.palette.text.primary : elementColor}`
              : `0 8px 24px ${alpha(elementColor, 0.22)}`,
          },
        }),
      }}
    >
      <CardActionArea
        component={Link}
        href={`/monsters/${monster.id}`}
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          justifyContent: "flex-start",
        }}
      >
        <Box
          sx={{
            position: "relative",
            height: 180,
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: hasGlow
              ? `radial-gradient(circle at center, ${alpha(elementColor, 0.16)} 0%, transparent 72%)`
              : alpha(elementColor, 0.08),
            borderBottom: isPixelated ? "2px solid" : "1px solid",
            borderColor: isLightPixel ? "text.primary" : "divider",
            overflow: "hidden",
          }}
        >
          <Chip
            icon={
              <ElementIcon
                sx={{ fontSize: 16, color: `${elementColor} !important` }}
              />
            }
            label={element.label}
            size="small"
            sx={{
              position: "absolute",
              top: 12,
              right: 12,
              fontWeight: 700,
              fontSize: "0.75rem",
              bgcolor: "background.paper",
              color: "text.primary",
              ...(!isPixelated && {
                borderColor: alpha(elementColor, 0.45),
              }),
            }}
          />

          {showImage ? (
            <Box
              component="img"
              src={imageSrc}
              alt={monster.name}
              onError={() => setImgError(true)}
              sx={{
                maxHeight: 132,
                maxWidth: "75%",
                objectFit: "contain",
                imageRendering: isPixelated ? "pixelated" : "auto",
                transition: "transform 0.25s ease",
                ".MuiCardActionArea-root:hover &": {
                  transform: "scale(1.06)",
                },
              }}
            />
          ) : (
            <Box
              sx={{
                width: 76,
                height: 76,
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
              <ElementIcon sx={{ fontSize: 38 }} />
            </Box>
          )}
        </Box>

        <CardContent sx={{ flex: 1, width: "100%", p: 2.25 }}>
          <Box sx={{ mb: 2 }}>
            <Typography variant="h6" fontWeight={700} noWrap>
              {monster.name}
            </Typography>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.5,
                mt: 0.25,
                color: "text.secondary",
              }}
            >
              {isSystem ? (
                <SmartToyIcon sx={{ fontSize: 15 }} />
              ) : (
                <PersonIcon sx={{ fontSize: 15 }} />
              )}
              <Typography variant="caption" noWrap>
                {creatorName}
              </Typography>
            </Box>
          </Box>

          <Stack spacing={1.25}>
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
                      mb: 0.4,
                    }}
                  >
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      fontWeight={600}
                    >
                      {label}
                    </Typography>
                    <Typography variant="caption" fontWeight={700}>
                      {value}
                    </Typography>
                  </Box>

                  <LinearProgress
                    variant="determinate"
                    value={percentage}
                    color={coloredStats ? color : "inherit"}
                  />
                </Box>
              );
            })}
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
