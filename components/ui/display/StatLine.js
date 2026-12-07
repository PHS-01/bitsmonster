"use client";

import { Box, Stack, Tooltip, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";

export default function StatLine({
  label,
  value = 0,
  max = 100,
  color = "primary.main",
  showValue = true,
  tooltip,
  height = 6,
  sx = [],
}) {
  const numeric = Math.max(0, Number(value) || 0);
  const safeMax = Math.max(1, Number(max) || 100);
  const percent = Math.min(100, (numeric / safeMax) * 100);

  const tooltipText =
    typeof tooltip === "function"
      ? tooltip(numeric, safeMax)
      : (tooltip ?? `${label ? `${label}: ` : ""}${numeric} / ${safeMax}`);

  return (
    <Tooltip title={tooltipText} arrow placement="top">
      <Box
        sx={[
          {
            width: "100%",
            cursor: "default",
            "&:hover .stat-line-track": {
              filter: "brightness(1.08)",
            },
          },
          ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
        ]}
      >
        {(label || showValue) && (
          <Stack
            direction="row"
            spacing={2}
            sx={{
              width: "100%",
              mb: 0.5,
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {label && (
              <Typography
                variant="caption"
                sx={{ fontWeight: 600, color: "text.secondary" }}
              >
                {label}
              </Typography>
            )}
            {showValue && (
              <Typography variant="caption" sx={{ fontWeight: 800 }}>
                {numeric}
              </Typography>
            )}
          </Stack>
        )}

        <Box
          className="stat-line-track"
          sx={(theme) => {
            const isMonochrome = theme.custom?.coloredStats === false;

            return {
              height,
              width: "100%",
              borderRadius: height / 2,
              bgcolor: isMonochrome
                ? alpha(theme.palette.text.primary, 0.16)
                : "action.hover",
              border: "1px solid",
              borderColor: isMonochrome ? "text.primary" : "divider",
              overflow: "hidden",
              transition: "filter 0.2s ease",
            };
          }}
        >
          <Box
            sx={(theme) => ({
              height: "100%",
              width: `${percent}%`,
              borderRadius: height / 2,
              bgcolor:
                theme.custom?.coloredStats === false ? "primary.main" : color,
              transition: "width 0.35s ease",
            })}
          />
        </Box>
      </Box>
    </Tooltip>
  );
}
