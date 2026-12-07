"use client";

import IconBadge from "@/components/ui/display/IconBadge";
import CatchingPokemonIcon from "@mui/icons-material/CatchingPokemon";
import PersonIcon from "@mui/icons-material/Person";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import { Card, Tooltip, Typography, keyframes } from "@mui/material";

const spinPulse = keyframes`
  0% { transform: rotate(0deg) scale(0.95); opacity: 0.75; }
  50% { transform: rotate(180deg) scale(1.08); opacity: 1; }
  100% { transform: rotate(360deg) scale(0.95); opacity: 0.75; }
`;

const SIDE_CONFIG = {
  player: { label: "Você", color: "primary", Icon: PersonIcon },
  enemy: { label: "Máquina", color: "secondary", Icon: SmartToyIcon },
};

export default function BattleMonsterPlaceholder({
  side = "player",
  loading = false,
  rollingName = "",
  emptyText = "Selecione um monstro para entrar na arena.",
  children = null,
}) {
  const {
    label,
    color,
    Icon: SideIcon,
  } = SIDE_CONFIG[side] || SIDE_CONFIG.player;

  return (
    <Card
      variant="outlined"
      sx={(theme) => {
        const isPixelated = Boolean(theme.custom?.pixelated);
        const isDark = theme.palette.mode === "dark";
        const pixelBorder = isDark ? "divider" : "text.primary";

        return {
          position: "relative",
          minHeight: 280,
          p: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: 1.5,
          borderStyle: "dashed",
          borderWidth: 2,
          borderColor: isPixelated
            ? pixelBorder
            : loading
              ? `${color}.main`
              : "divider",
          ...(isPixelated && { boxShadow: "none" }),
        };
      }}
    >
      <Tooltip title={label} arrow>
        <IconBadge
          size={34}
          color={`${color}.main`}
          sx={(theme) => ({
            position: "absolute",
            top: 10,
            left: 12,
            ...(!theme.custom?.pixelated && {
              border: "1px solid",
              borderColor: "divider",
            }),
          })}
        >
          <SideIcon fontSize="small" />
        </IconBadge>
      </Tooltip>

      {loading ? (
        <>
          <CatchingPokemonIcon
            sx={{
              fontSize: 52,
              color: `${color}.main`,
              animation: `${spinPulse} 1.1s linear infinite`,
            }}
          />
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            Sorteando criatura...
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "text.secondary", fontWeight: 600 }}
          >
            {rollingName || "Buscando na arena"}
          </Typography>
        </>
      ) : (
        children || (
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {emptyText}
          </Typography>
        )
      )}
    </Card>
  );
}
