"use client";

import { Box, Paper, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";

export default function EmptyState({ title, description, action }) {
  const theme = useTheme();
  const isPixelated = theme.custom?.pixelated ?? false;
  const isLightPixel = isPixelated && theme.palette.mode === "light";

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 4, sm: 6 },
        textAlign: "center",
        bgcolor: "background.paper",
        border: isPixelated ? "2px dashed" : "1px dashed",
        borderColor: isLightPixel ? "text.primary" : "divider",
        borderRadius: isPixelated ? 0 : 3,
      }}
    >
      <Typography variant="h6" fontWeight={700} gutterBottom>
        {title}
      </Typography>

      {description && (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: action ? 2.5 : 0 }}
        >
          {description}
        </Typography>
      )}

      {action && <Box>{action}</Box>}
    </Paper>
  );
}
