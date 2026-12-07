"use client";

import ElementChip from "@/components/ui/display/ElementChip";
import { Stack } from "@mui/material";

export default function FilterGroup({
  options = [],
  value,
  onChange,
  defaultValue = "all",
  size = "medium",
  sx = [],
}) {
  function handleSelect(optionValue) {
    if (optionValue === value && defaultValue !== undefined) {
      onChange?.(defaultValue);
      return;
    }
    onChange?.(optionValue);
  }

  return (
    <Stack
      direction="row"
      spacing={1}
      useFlexGap
      sx={[{ flexWrap: "wrap" }, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}
    >
      {options.map(({ value: optValue, label, color, Icon, icon }) => (
        <ElementChip
          key={optValue}
          type={color ? optValue : undefined}
          label={label}
          color={color}
          icon={Icon || icon}
          size={size}
          selected={value === optValue}
          clickable
          onClick={() => handleSelect(optValue)}
        />
      ))}
    </Stack>
  );
}
