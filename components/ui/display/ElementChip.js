import { getElementConfig } from "@/lib/elements";
import { Chip } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { isValidElement } from "react";

export default function ElementChip({
  type,
  label,
  icon,
  color,
  size = "small",
  selected = false,
  clickable = false,
  className = "",
  sx = [],
  ...props
}) {
  const element = type ? getElementConfig(type) : null;
  const isInteractive = clickable || Boolean(props.onClick);

  const resolvedLabel = label ?? element?.label;
  const RawIcon = icon || element?.Icon;
  const renderedIcon = !RawIcon ? undefined : isValidElement(RawIcon) ? (
    RawIcon
  ) : (
    <RawIcon />
  );

  return (
    <Chip
      size={size}
      label={resolvedLabel}
      icon={renderedIcon}
      clickable={isInteractive}
      className={`element-chip ${selected ? "element-chip--selected" : ""} ${className}`.trim()}
      sx={[
        (theme) => {
          const elementColor = color
            ? theme.palette.elements?.[type] || color
            : element
              ? theme.palette.elements?.[element.key] || element.color
              : null;

          const activeBg = elementColor || theme.palette.primary.main;
          const selectedText =
            activeBg === theme.palette.primary.main
              ? theme.palette.primary.contrastText
              : theme.palette.getContrastText(activeBg);

          const borderColor = elementColor
            ? selected
              ? elementColor
              : alpha(elementColor, 0.45)
            : selected
              ? activeBg
              : theme.palette.divider;

          const hoverBg = selected
            ? activeBg
            : elementColor
              ? alpha(elementColor, 0.14)
              : theme.palette.action.hover;

          const hoverBorder = elementColor || theme.palette.primary.main;

          return {
            "--el-color": activeBg,
            "--el-hover-border": hoverBorder,
            fontWeight: selected || !isInteractive ? 700 : 500,
            fontSize: size === "small" ? "0.75rem" : "0.8125rem",
            bgcolor: selected ? activeBg : "background.paper",
            color: selected ? selectedText : "text.primary",
            border: "1px solid",
            borderColor,
            transition: "all 0.18s ease",
            "& .MuiChip-icon": {
              fontSize: size === "small" ? 16 : 18,
              color: `${selected ? selectedText : elementColor || "inherit"} !important`,
            },
            ...(isInteractive && {
              "&:hover, &.MuiChip-clickable:hover": {
                bgcolor: hoverBg,
                borderColor: hoverBorder,
              },
            }),
          };
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
      {...props}
    />
  );
}
