"use client";

import { Chip, Divider, Paper, Stack, Typography } from "@mui/material";

const OUTCOME_LABELS = {
  dodged: { text: "Esquivou", color: "info" },
  blocked: { text: "Bloqueou", color: "secondary" },
  crit: { text: "Crítico", color: "error" },
  hit: { text: "Acertou", color: "default" },
};

export default function BattleLogPanel({ battleLog = [] }) {
  if (battleLog.length === 0) return null;

  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Typography
        variant="caption"
        sx={{
          fontWeight: 800,
          color: "text.secondary",
          textTransform: "uppercase",
          letterSpacing: 0.8,
        }}
      >
        Registro da Batalha
      </Typography>

      <Divider sx={{ my: 1 }} />

      <Stack spacing={1} sx={{ maxHeight: 220, overflowY: "auto", pr: 0.5 }}>
        {[...battleLog].reverse().map((entry) => {
          const badge = OUTCOME_LABELS[entry.outcome] || OUTCOME_LABELS.hit;

          return (
            <Stack
              key={entry.id}
              direction="row"
              spacing={1.25}
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
                py: 0.5,
              }}
            >
              <Stack
                direction="row"
                spacing={1}
                sx={{ alignItems: "center", minWidth: 0 }}
              >
                <Chip
                  size="small"
                  label={`#${entry.turn}`}
                  sx={{ fontWeight: 700, minWidth: 38 }}
                />
                <Typography variant="body2" noWrap>
                  {entry.summary}
                </Typography>
              </Stack>

              <Chip
                size="small"
                color={badge.color}
                label={
                  entry.outcome === "dodged"
                    ? badge.text
                    : `${badge.text} (-${entry.damage})`
                }
                sx={{ fontWeight: 700, flexShrink: 0 }}
              />
            </Stack>
          );
        })}
      </Stack>
    </Paper>
  );
}
