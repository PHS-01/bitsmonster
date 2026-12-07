"use client";

import OwnerActions from "@/components/monsters/OwnerActions";
import ExpandableButton from "@/components/ui/buttons/ExpandableButton";
import ElementChip from "@/components/ui/display/ElementChip";
import MonsterSprite from "@/components/ui/display/MonsterSprite";
import StatBar from "@/components/ui/display/StatBar";
import SurfaceCard from "@/components/ui/surfaces/SurfaceCard";
import { getElementConfig } from "@/lib/elements";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PersonIcon from "@mui/icons-material/Person";
import ScaleIcon from "@mui/icons-material/Scale";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import StraightenIcon from "@mui/icons-material/Straighten";
import { Box, Divider, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";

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

function MeasureTile({ icon, label, value }) {
  return (
    <Box
      className="stat-tile"
      sx={{
        px: 2,
        py: 1.25,
        bgcolor: "action.hover",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 1.5,
        display: "flex",
        alignItems: "center",
        gap: 1.25,
      }}
    >
      <Box
        sx={{
          display: "flex",
          color: "primary.main",
          flexShrink: 0,
        }}
      >
        {icon}
      </Box>
      <Box>
        <Typography
          variant="caption"
          sx={{
            display: "block",
            color: "text.secondary",
            fontWeight: 700,
            textTransform: "uppercase",
          }}
        >
          {label}
        </Typography>
        <Typography variant="body2" sx={{ fontWeight: 800 }}>
          {value}
        </Typography>
      </Box>
    </Box>
  );
}

export default function MonsterDetails({ monster, isOwner = false }) {
  const element = getElementConfig(monster.type);
  const imageSrc = monster.image_url || monster.sprite_url || monster.image;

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
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <ExpandableButton href="/monsters" label="Voltar">
          <ArrowBackIcon />
        </ExpandableButton>

        {isOwner && <OwnerActions monsterId={monster.id} />}
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "stretch",
          gap: 3,
        }}
      >
        <SurfaceCard
          sx={{
            width: { xs: "100%", md: 320 },
            minHeight: { xs: 250, md: 320 },
            p: 0,
            flexShrink: 0,
            display: "flex",
            overflow: "hidden",
          }}
        >
          <Box
            className="monster-details__stage"
            sx={(theme) => {
              const elColor =
                theme.palette.elements?.[element.key] || element.color;
              return {
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                p: 3,
                "--stage-tint": alpha(elColor, 0.08),
                background: `radial-gradient(circle at center, ${alpha(elColor, 0.18)} 0%, transparent 72%)`,
              };
            }}
          >
            <MonsterSprite
              src={imageSrc}
              alt={monster.name}
              type={monster.type}
              size={210}
              fallbackSize={112}
            />
          </Box>
        </SurfaceCard>

        <SurfaceCard
          sx={{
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
            <ElementChip type={monster.type} size="medium" />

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
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {creatorName}
              </Typography>
            </Box>
          </Box>

          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              fontSize: { xs: "1.75rem", sm: "2.25rem" },
              lineHeight: 1.25,
              wordBreak: "break-word",
            }}
          >
            {monster.name}
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: 1.5,
            }}
          >
            <MeasureTile
              icon={<StraightenIcon sx={{ fontSize: 20 }} />}
              label="Altura"
              value={heightValue}
            />
            <MeasureTile
              icon={<ScaleIcon sx={{ fontSize: 20 }} />}
              label="Peso"
              value={weightValue}
            />
          </Box>

          <Divider />

          <Box>
            <Typography
              variant="caption"
              sx={{
                display: "block",
                mb: 0.5,
                color: "text.secondary",
                fontWeight: 700,
                textTransform: "uppercase",
              }}
            >
              Descrição
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: monster.description ? "text.primary" : "text.secondary",
                lineHeight: 1.65,
              }}
            >
              {monster.description ||
                "Nenhuma descrição informada para esta criatura."}
            </Typography>
          </Box>
        </SurfaceCard>
      </Box>

      <SurfaceCard sx={{ p: { xs: 3, sm: 4 } }}>
        <Typography variant="h5" sx={{ fontWeight: 800, mb: 2.5 }}>
          Atributos
        </Typography>

        <Stack spacing={2}>
          {STAT_CONFIG.map(({ key, label, color }) => (
            <StatBar
              key={key}
              label={label}
              value={Number(monster[key] ?? 0)}
              max={STAT_MAX}
              color={color}
              height={10}
            />
          ))}
        </Stack>
      </SurfaceCard>
    </Box>
  );
}
