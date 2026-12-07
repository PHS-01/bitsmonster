import { Box, LinearProgress, Typography } from "@mui/material";

export default function StatBar({
  label,
  value = 0,
  max = 150,
  color = "primary",
  showValue = true,
  formatValue,
  sx = {},
}) {
  const numericValue = Number(value ?? 0);
  const percentage = Math.min(
    100,
    Math.max(0, Math.round((numericValue / max) * 100)),
  );
  const displayValue = formatValue ? formatValue(numericValue) : numericValue;

  return (
    <Box sx={sx}>
      {(label || showValue) && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 0.4,
          }}
        >
          {label && (
            <Typography
              variant="caption"
              sx={{ color: "text.secondary", fontWeight: 600 }}
            >
              {label}
            </Typography>
          )}
          {showValue && (
            <Typography variant="caption" sx={{ fontWeight: 700 }}>
              {displayValue}
            </Typography>
          )}
        </Box>
      )}

      <LinearProgress variant="determinate" value={percentage} color={color} />
    </Box>
  );
}
