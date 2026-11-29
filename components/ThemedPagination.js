"use client";

import { Box, Pagination, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";

export default function ThemedPagination({ count, page, onChange }) {
  const theme = useTheme();
  const isPixelated = theme.custom?.pixelated ?? false;
  const isLightPixel = isPixelated && theme.palette.mode === "light";

  if (count <= 1) return null;

  const pixelShadow = isLightPixel
    ? `2px 2px 0px ${theme.palette.text.primary}`
    : "2px 2px 0px #040804";

  return (
    <Box
      sx={{
        mt: 4,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 1,
      }}
    >
      <Pagination
        count={count}
        page={page}
        onChange={onChange}
        color="primary"
        shape="rounded"
        showFirstButton
        showLastButton
        sx={{
          "& .MuiPaginationItem-root": {
            bgcolor: "background.paper",
            ...(isPixelated && {
              borderRadius: 0,
              border: "2px solid",
              borderColor: isLightPixel ? "text.primary" : "divider",
              boxShadow: pixelShadow,
            }),
            "&.Mui-selected": {
              bgcolor: "primary.main",
              color: "primary.contrastText",
              borderColor: isLightPixel ? "text.primary" : "primary.main",
              "&:hover": {
                bgcolor: "primary.dark",
              },
            },
          },
        }}
      />
      <Typography variant="caption" color="text.secondary">
        Página {page} de {count}
      </Typography>
    </Box>
  );
}
