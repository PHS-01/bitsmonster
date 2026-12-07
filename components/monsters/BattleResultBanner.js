"use client";

import ExpandableButton from "@/components/ui/buttons/ExpandableButton";
import IconBadge from "@/components/ui/display/IconBadge";
import CasinoIcon from "@mui/icons-material/Casino";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import ReplayIcon from "@mui/icons-material/Replay";
import { Box, Paper, Stack, Typography } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";

export default function BattleResultBanner({
  winnerSide,
  winnerMonster,
  totalTurns,
  playerHp,
  enemyHp,
  isLoggedIn,
  onRematch,
  onReroll,
}) {
  const theme = useTheme();
  const isPixelated = Boolean(theme.custom?.pixelated);
  const isMonochrome = theme.custom?.coloredStats === false;

  const tone = isMonochrome
    ? "primary"
    : winnerSide === "player"
      ? "success"
      : winnerSide === "enemy"
        ? "error"
        : "warning";

  const headline =
    winnerSide === "player"
      ? `Vitória! ${winnerMonster?.name} venceu a batalha!`
      : winnerSide === "enemy"
        ? `Derrota! ${winnerMonster?.name} venceu a batalha.`
        : "Empate na arena!";

  return (
    <Paper
      variant={isPixelated ? "outlined" : "elevation"}
      elevation={isPixelated ? 0 : 2}
      sx={() => {
        const accent = theme.palette[tone].main;

        return {
          p: 2.5,
          ...(!isPixelated && {
            border: "2px solid",
            borderColor: accent,
            bgcolor: alpha(accent, 0.08),
            ...(theme.custom?.elementalGlow && {
              boxShadow: `0 0 24px ${alpha(accent, 0.22)}`,
            }),
          }),
        };
      }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{
          alignItems: { xs: "flex-start", sm: "center" },
          justifyContent: "space-between",
        }}
      >
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          <IconBadge
            size={46}
            color={`${tone}.main`}
            bgcolor="background.paper"
            sx={{
              ...(!isPixelated && {
                border: "1px solid",
                borderColor: "divider",
              }),
            }}
          >
            <EmojiEventsIcon />
          </IconBadge>

          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 900 }}>
              {headline}
            </Typography>
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              Encerrada em {totalTurns} {totalTurns === 1 ? "turno" : "turnos"}{" "}
              • HP restante: <strong>{playerHp}</strong> vs{" "}
              <strong>{enemyHp}</strong>
            </Typography>
          </Box>
        </Stack>

        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <ExpandableButton
            label="Revanche"
            color="primary"
            onClick={onRematch}
          >
            <ReplayIcon fontSize="small" />
          </ExpandableButton>

          <ExpandableButton
            label={isLoggedIn ? "Novo oponente" : "Novos monstros"}
            color="secondary"
            onClick={onReroll}
          >
            <CasinoIcon fontSize="small" />
          </ExpandableButton>
        </Stack>
      </Stack>
    </Paper>
  );
}
