"use client";

import ElementIcon from "@/components/ui/display/ElementIcon";
import { getElementConfig } from "@/lib/elements";
import { Box } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { keyframes } from "@mui/system";

const elementPulse = keyframes`
  0%, 100% {
    transform: scale(1);
    box-shadow: var(--orb-shadow-rest);
  }
  50% {
    transform: scale(1.08);
    box-shadow: var(--orb-shadow-peak);
  }
`;

const iconSwap = keyframes`
  0% {
    opacity: 0;
    transform: scale(0.72) rotate(-10deg);
  }
  100% {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
`;

export default function ElementOrb({
  element,
  type,
  size = 88,
  iconSize = 42,
  pulse = true,
  children,
  className = "",
  sx = [],
}) {
  const resolvedElement = element || (type ? getElementConfig(type) : null);
  if (!resolvedElement) return null;

  return (
    <Box
      className={`element-orb ${className}`.trim()}
      sx={[
        (theme) => {
          const activeColor =
            theme.palette.elements?.[resolvedElement.key] ||
            resolvedElement.color;

          return {
            width: size,
            height: size,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            bgcolor: alpha(activeColor, 0.12),
            border: "2px solid",
            borderColor: alpha(activeColor, 0.55),
            "--orb-shadow-rest": `0 0 20px ${alpha(activeColor, 0.25)}, inset 0 0 12px ${alpha(activeColor, 0.12)}`,
            "--orb-shadow-peak": `0 0 36px ${alpha(activeColor, 0.45)}, inset 0 0 20px ${alpha(activeColor, 0.2)}`,
            boxShadow: "var(--orb-shadow-rest)",
            transition: "background-color 0.45s ease, border-color 0.45s ease",
            animation: pulse
              ? `${elementPulse} 1.6s ease-in-out infinite`
              : "none",
          };
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      <Box
        key={resolvedElement.key}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          animation: `${iconSwap} 0.35s cubic-bezier(0.22, 1, 0.36, 1)`,
        }}
      >
        {children || <ElementIcon element={resolvedElement} size={iconSize} />}
      </Box>
    </Box>
  );
}
