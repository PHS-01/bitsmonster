"use client";

import { Box, Slider, Typography } from "@mui/material";

export default function StatLineInput({
  label,
  value,
  min = 10,
  max = 100,
  remainingPoints = 0,
  onChange,
  color = "primary",
  disabled = false,
}) {
  const handleChange = (_event, newValue) => {
    const next = Array.isArray(newValue) ? newValue[0] : newValue;

    if (next > value) {
      const allowed = Math.max(remainingPoints, 0);
      onChange?.(Math.min(next, value + allowed, max));
      return;
    }

    onChange?.(next);
  };

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          mb: 0.5,
        }}
      >
        <Typography variant="body2" sx={{ fontWeight: 700 }}>
          {label}
        </Typography>
        <Typography variant="body2" sx={{ fontWeight: 800 }}>
          {value}
        </Typography>
      </Box>

      <Slider
        value={value}
        min={min}
        max={max}
        step={1}
        color={color}
        disabled={disabled}
        onChange={handleChange}
        aria-label={label}
        sx={{
          height: 10,
          py: 1.5,
          "& .MuiSlider-thumb": { width: 18, height: 18 },
        }}
      />
    </Box>
  );
}
