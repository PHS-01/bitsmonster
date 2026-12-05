"use client";

import { AppBar, Box, Toolbar } from "@mui/material";

export default function TopBar({
  left = null,
  center = null,
  right = null,
  position = "sticky",
  sx = {},
}) {
  return (
    <AppBar position={position} sx={sx}>
      <Toolbar
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 1, md: 4 },
            minWidth: 0,
          }}
        >
          {left}
        </Box>

        {center && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flex: 1,
              minWidth: 0,
            }}
          >
            {center}
          </Box>
        )}

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 0.75, sm: 1.5 },
            flexShrink: 0,
          }}
        >
          {right}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
