"use client";

import ElementChip from "@/components/ui/display/ElementChip";
import MonsterSprite from "@/components/ui/display/MonsterSprite";
import StatBar from "@/components/ui/display/StatBar";
import { getElementConfig } from "@/lib/elements";
import PersonIcon from "@mui/icons-material/Person";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Stack,
  Typography,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import Link from "next/link";

const STAT_MAX = 150;

const STAT_CONFIG = [
  { key: "hp", label: "HP", color: "success" },
  { key: "attack", label: "Ataque", color: "error" },
  { key: "defense", label: "Defesa", color: "info" },
  { key: "speed", label: "Velocidade", color: "warning" },
];

export default function MonsterCard({ monster, sx = {} }) {
  const element = getElementConfig(monster.type);
  const imageSrc = monster.image_url || monster.sprite_url || monster.image;

  const isSystem = !monster.user_id;
  const creatorName = isSystem
    ? "Sistema"
    : monster.profiles?.username || "Treinador";

  return (
    <Card
      elevation={0}
      className="monster-card"
      sx={(theme) => {
        const elementColor =
          theme.palette.elements?.[element.key] || element.color;

        return {
          height: "100%",
          display: "flex",
          flexDirection: "column",
          bgcolor: "background.paper",
          "--card-hover-border": elementColor,
          "--card-hover-shadow": `0 8px 24px ${alpha(elementColor, 0.22)}`,
          "&:hover": {
            borderColor: "var(--card-hover-border)",
            boxShadow: "var(--card-hover-shadow)",
          },
          ...sx,
        };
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
          className="monster-card__stage"
          sx={(theme) => {
            const elementColor =
              theme.palette.elements?.[element.key] || element.color;

            return {
              position: "relative",
              height: 180,
              width: "100%",
              px: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: `radial-gradient(circle at center, ${alpha(elementColor, 0.16)} 0%, transparent 72%)`,
              borderBottom: "1px solid",
              borderColor: "divider",
              overflow: "hidden",
            };
          }}
        >
          <ElementChip
            type={monster.type}
            sx={{ position: "absolute", top: 12, right: 12 }}
          />

          <MonsterSprite
            src={imageSrc}
            alt={monster.name}
            type={monster.type}
            zoomOnHover
            sx={{ maxWidth: "75%" }}
          />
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
            {STAT_CONFIG.map(({ key, label, color }) => (
              <StatBar
                key={key}
                label={label}
                value={monster[key]}
                max={STAT_MAX}
                color={color}
              />
            ))}
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
