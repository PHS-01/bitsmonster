"use client";

import MonsterInfoMenu from "@/components/monsters/MonsterInfoMenu";
import MonsterSprite from "@/components/ui/display/MonsterSprite";
import IconBadge from "@/components/ui/display/IconBadge";
import StatLine from "@/components/ui/display/StatLine";
import { getElementConfig } from "@/lib/elements";
import PersonIcon from "@mui/icons-material/Person";
import ShieldIcon from "@mui/icons-material/Shield";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import {
  Box,
  Card,
  Chip,
  Stack,
  Tooltip,
  Typography,
  keyframes,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";

const SIDE_CONFIG = {
  player: { label: "Você", color: "primary", Icon: PersonIcon },
  enemy: { label: "Máquina", color: "secondary", Icon: SmartToyIcon },
};

const lungeRight = keyframes`
  0%, 100% { transform: translateX(0) scale(1); }
  40% { transform: translateX(28px) scale(1.03); }
`;

const lungeLeft = keyframes`
  0%, 100% { transform: translateX(0) scale(1); }
  40% { transform: translateX(-28px) scale(1.03); }
`;

const hitShake = keyframes`
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-9px); }
  50% { transform: translateX(9px); }
  75% { transform: translateX(-5px); }
`;

const dodgeSlide = keyframes`
  0%, 100% { transform: translateY(0); opacity: 1; }
  35% { transform: translateY(-16px); opacity: 0.5; }
`;

const blockBrace = keyframes`
  0%, 100% { transform: scale(1); }
  40% { transform: scale(0.95); }
`;

const floatDamage = keyframes`
  0% { opacity: 0; transform: translate(-50%, 10px) scale(0.85); }
  20% { opacity: 1; transform: translate(-50%, -6px) scale(1.06); }
  85% { opacity: 1; transform: translate(-50%, -36px) scale(1); }
  100% { opacity: 0; transform: translate(-50%, -50px) scale(0.95); }
`;

function getCardAnimation(type, isPlayer) {
  switch (type) {
    case "attack":
      return `${isPlayer ? lungeRight : lungeLeft} 400ms cubic-bezier(0.22, 1, 0.36, 1)`;
    case "hit":
      return `${hitShake} 400ms ease-in-out`;
    case "dodge":
      return `${dodgeSlide} 420ms ease-out`;
    case "block":
      return `${blockBrace} 360ms ease-out`;
    default:
      return "none";
  }
}

function getFloatingBadge(event) {
  if (!event) return null;
  if (event.outcome === "dodged") {
    return { text: "ESQUIVOU!", subtext: null, paletteKey: "info" };
  }
  if (event.outcome === "blocked") {
    return {
      text: `-${event.damage}`,
      subtext: "BLOQUEOU!",
      paletteKey: "secondary",
    };
  }
  if (event.outcome === "crit") {
    return {
      text: `-${event.damage}!`,
      subtext:
        event.effectiveness === "super" ? "CRÍTICO • SUPER!" : "CRÍTICO!",
      paletteKey: "error",
    };
  }
  if (event.effectiveness === "super") {
    return {
      text: `-${event.damage}`,
      subtext: "SUPER EFETIVO!",
      paletteKey: "warning",
    };
  }
  if (event.effectiveness === "weak") {
    return {
      text: `-${event.damage}`,
      subtext: "Pouco efetivo",
      paletteKey: "neutral",
    };
  }
  return { text: `-${event.damage}`, subtext: null, paletteKey: "error" };
}

export default function BattleMonsterCard({
  monster,
  side = "player",
  currentHp,
  maxHp,
  animation = null,
  floatingEvent = null,
  isWinner = false,
}) {
  const theme = useTheme();
  if (!monster) return null;

  const isPixelated = Boolean(theme.custom?.pixelated);
  const isMonochrome = theme.custom?.coloredStats === false;
  const isDark = theme.palette.mode === "dark";
  const isPlayer = side === "player";
  const {
    label,
    color,
    Icon: SideIcon,
  } = SIDE_CONFIG[side] || SIDE_CONFIG.player;

  const element = getElementConfig(monster.type);
  const resolvedMaxHp = maxHp ?? Math.max(20, (Number(monster.hp) || 50) * 2);
  const resolvedHp = Math.max(0, currentHp ?? resolvedMaxHp);
  const hpPercent = Math.min(100, (resolvedHp / resolvedMaxHp) * 100);
  const hpColor =
    hpPercent > 50
      ? "success.main"
      : hpPercent > 25
        ? "warning.main"
        : "error.main";
  const isDefeated = resolvedHp === 0;
  const badge = getFloatingBadge(floatingEvent);

  const activeElementColor =
    theme.palette.elements?.[element.key] || element.color;

  return (
    <Box sx={{ position: "relative" }}>
      {badge && (
        <Box
          key={floatingEvent.id}
          sx={() => {
            const bg = isMonochrome
              ? theme.palette.primary.main
              : badge.paletteKey === "neutral"
                ? theme.palette.text.secondary
                : theme.palette[badge.paletteKey]?.main ||
                  theme.palette.error.main;

            const pixelBorder = isDark ? "divider" : "text.primary";
            const pixelShadow = isDark ? "#040804" : theme.palette.text.primary;

            return {
              position: "absolute",
              top: 24,
              left: "50%",
              zIndex: 10,
              pointerEvents: "none",
              px: 1.75,
              py: 0.5,
              borderRadius: 1,
              bgcolor: bg,
              color: theme.palette.getContrastText(bg),
              border: isPixelated ? "2px solid" : "1px solid",
              borderColor: isPixelated ? pixelBorder : "divider",
              boxShadow: isPixelated ? `3px 3px 0px ${pixelShadow}` : 3,
              textAlign: "center",
              whiteSpace: "nowrap",
              animation: `${floatDamage} 950ms cubic-bezier(0.16, 1, 0.3, 1) forwards`,
            };
          }}
        >
          <Typography variant="h6" fontWeight={900} sx={{ lineHeight: 1.1 }}>
            {badge.text}
          </Typography>
          {badge.subtext && (
            <Typography
              variant="caption"
              fontWeight={800}
              sx={{ display: "block", fontSize: "0.65rem" }}
            >
              {badge.subtext}
            </Typography>
          )}
        </Box>
      )}

      <Card
        key={animation?.key ?? "idle"}
        elevation={isWinner ? 4 : 1}
        sx={{
          position: "relative",
          minHeight: 280,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          ...(isPixelated
            ? {
                ...(isWinner && { borderColor: "primary.main" }),
                ...(animation?.type === "hit" && { borderColor: "error.main" }),
              }
            : {
                ...(isWinner && {
                  border: "2px solid",
                  borderColor: "success.main",
                }),
                ...(animation?.type === "hit" && {
                  border: "2px solid",
                  borderColor: "error.main",
                }),
                ...(theme.custom?.elementalHover && {
                  "&:hover": {
                    borderColor: activeElementColor,
                    boxShadow: `0 10px 28px ${alpha(activeElementColor, 0.24)}`,
                  },
                }),
              }),
          opacity: isDefeated ? 0.55 : 1,
          filter: isDefeated ? "grayscale(0.85)" : "none",
          transition:
            "opacity 350ms ease, filter 350ms ease, border-color 220ms ease, box-shadow 220ms ease",
          animation: getCardAnimation(animation?.type, isPlayer),
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: 10,
            left: 12,
            right: 10,
            zIndex: 3,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
            <Tooltip title={label} arrow>
              <IconBadge
                size={34}
                color={`${color}.main`}
                bgcolor="background.paper"
                sx={{
                  ...(!isPixelated && {
                    border: "1px solid",
                    borderColor: "divider",
                  }),
                }}
              >
                <SideIcon fontSize="small" />
              </IconBadge>
            </Tooltip>

            {isWinner && (
              <Chip
                size="small"
                label="Vencedor"
                color={isMonochrome ? "primary" : "success"}
                sx={{ fontWeight: 700 }}
              />
            )}
          </Stack>

          <MonsterInfoMenu monster={monster} />
        </Box>

        <Box
          sx={{
            position: "relative",
            flex: 1,
            minHeight: 215,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: theme.custom?.elementalGlow
              ? `radial-gradient(circle at 50% 48%, ${alpha(activeElementColor, 0.2)}, transparent 72%)`
              : "none",
            pt: 4,
            px: 2,
            "& img": {
              imageRendering: isPixelated ? "pixelated" : "auto",
              filter: theme.custom?.elementalGlow
                ? `drop-shadow(0 8px 16px ${alpha(activeElementColor, 0.32)})`
                : "none",
              transform: isPlayer ? "scaleX(1)" : "scaleX(-1)",
            },
          }}
        >
          {animation?.type === "block" && (
            <ShieldIcon
              sx={{
                position: "absolute",
                fontSize: 84,
                color: isMonochrome ? "text.primary" : "info.main",
                opacity: 0.35,
                zIndex: 2,
              }}
            />
          )}

          <MonsterSprite
            src={monster.image_url}
            alt={monster.name}
            type={monster.type}
            size={170}
            fallbackSize={96}
          />
        </Box>

        <Box sx={{ px: 2, pb: 1.75, pt: 1 }}>
          <StatLine
            label="HP"
            value={resolvedHp}
            max={resolvedMaxHp}
            color={hpColor}
            height={8}
          />
        </Box>
      </Card>
    </Box>
  );
}
