import { Box } from "@mui/material";

export default function IconBadge({
  children,
  size = 42,
  color = "primary.main",
  bgcolor = "action.hover",
  className = "",
  sx = [],
  ...props
}) {
  return (
    <Box
      className={`icon-badge ${className}`.trim()}
      sx={[
        {
          width: size,
          height: size,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          bgcolor,
          color,
          borderRadius: 1.5,
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
      {...props}
    >
      {children}
    </Box>
  );
}
