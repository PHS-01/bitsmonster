"use client";

import { Chip, Stack } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";

export default function FilterGroup({
  options = [],
  value,
  onChange,
  defaultValue = "all",
}) {
  const theme = useTheme();
  const isPixelated = theme.custom?.pixelated ?? false;
  const isColored = theme.custom?.coloredStats ?? true;
  const hasGlow = theme.custom?.elementalGlow ?? false;
  const isLightMode = theme.palette.mode === "light";

  const pixelShadow = isLightMode
    ? `2px 2px 0px ${theme.palette.text.primary}`
    : "2px 2px 0px #040804";

  function handleSelect(optionValue) {
    if (optionValue === value && defaultValue !== undefined) {
      onChange?.(defaultValue);
      return;
    }
    onChange?.(optionValue);
  }

  return (
    <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
      {options.map(({ value: optValue, label, color, Icon }) => {
        const active = value === optValue;
        const resolvedColor = color
          ? theme.palette.elements?.[optValue] || color
          : null;

        const activeBg = resolvedColor || theme.palette.primary.main;
        const activeText = !isColored
          ? theme.palette.primary.contrastText
          : theme.palette.getContrastText(activeBg);

        const inactiveBorder =
          isPixelated && isLightMode ? "text.primary" : "divider";
        const activeBorder =
          isPixelated && isLightMode ? "text.primary" : activeBg;

        return (
          <Chip
            key={optValue}
            icon={
              Icon ? (
                <Icon
                  sx={{
                    fontSize: 17,
                    color: `${active ? activeText : resolvedColor || "inherit"} !important`,
                  }}
                />
              ) : undefined
            }
            label={label}
            clickable
            onClick={() => handleSelect(optValue)}
            sx={{
              fontWeight: active ? 700 : 500,
              bgcolor: active ? activeBg : "background.paper",
              color: active ? activeText : "text.primary",
              border: isPixelated ? "2px solid" : "1px solid",
              borderColor: active ? activeBorder : inactiveBorder,
              ...(isPixelated && { boxShadow: pixelShadow }),
              ...(active &&
                !isPixelated &&
                hasGlow && {
                  boxShadow: `0 0 12px ${alpha(activeBg, 0.4)}`,
                }),
              transition: "all 0.18s ease",
              "&:hover, &.MuiChip-clickable:hover": {
                bgcolor: active
                  ? activeBg
                  : resolvedColor
                    ? alpha(resolvedColor, 0.14)
                    : "action.hover",
                borderColor:
                  isPixelated && isLightMode
                    ? "text.primary"
                    : resolvedColor || "primary.main",
              },
            }}
          />
        );
      })}
    </Stack>
  );
}
