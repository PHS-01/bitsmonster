"use client";

import ElementOrb from "@/components/ui/feedback/ElementOrb";
import ProgressDots from "@/components/ui/feedback/ProgressDots";
import SurfaceCard from "@/components/ui/surfaces/SurfaceCard";
import { ELEMENT_LIST } from "@/lib/elements";
import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";

export default function ElementLoader({
  message = "Carregando Monstros...",
  intervalMs = 950,
  minHeight = "60vh",
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ELEMENT_LIST.length);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [intervalMs]);

  const current = ELEMENT_LIST[index];

  return (
    <Box
      role="status"
      aria-live="polite"
      sx={{
        minHeight,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      <SurfaceCard
        centered
        sx={{
          px: { xs: 4, sm: 5 },
          py: { xs: 4, sm: 4.5 },
          minWidth: { xs: 250, sm: 290 },
          gap: 2.5,
        }}
      >
        <ElementOrb element={current} />

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 1,
          }}
        >
          <Typography
            variant="body2"
            sx={{ color: "text.primary", fontWeight: 600 }}
          >
            {message}
          </Typography>

          <ProgressDots
            items={ELEMENT_LIST}
            activeIndex={index}
            getColor={(item, theme) =>
              theme.palette.elements?.[item.key] || item.color
            }
          />
        </Box>
      </SurfaceCard>
    </Box>
  );
}
