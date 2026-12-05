"use client";

import { Box } from "@mui/material";

const PIXEL_BLOCKS = [
  { left: "5%", top: "14%", size: 10, duration: "4.5s", delay: "0s" },
  { left: "11%", top: "52%", size: 26, duration: "6.5s", delay: "-2s" },
  { left: "17%", top: "82%", size: 14, duration: "5s", delay: "-3.5s" },
  { left: "22%", top: "28%", size: 32, duration: "7.5s", delay: "-1s" },
  { left: "29%", top: "66%", size: 12, duration: "4.8s", delay: "-4s" },
  { left: "35%", top: "16%", size: 20, duration: "6s", delay: "-2.5s" },
  { left: "41%", top: "76%", size: 28, duration: "7s", delay: "-5s" },
  { left: "47%", top: "40%", size: 8, duration: "4.2s", delay: "-1.5s" },
  { left: "53%", top: "18%", size: 24, duration: "6.2s", delay: "-3s" },
  { left: "58%", top: "62%", size: 34, duration: "8s", delay: "-4.5s" },
  { left: "64%", top: "32%", size: 12, duration: "5.2s", delay: "-0.8s" },
  { left: "70%", top: "84%", size: 18, duration: "6.8s", delay: "-2.8s" },
  { left: "75%", top: "22%", size: 28, duration: "7.2s", delay: "-5.5s" },
  { left: "81%", top: "56%", size: 10, duration: "4.6s", delay: "-1.8s" },
  { left: "86%", top: "74%", size: 22, duration: "6.4s", delay: "-3.2s" },
  { left: "91%", top: "16%", size: 16, duration: "5.4s", delay: "-4.2s" },
  { left: "95%", top: "44%", size: 30, duration: "7.6s", delay: "-2.2s" },
];

export default function PixelBlocksBackground() {
  return (
    <>
      {PIXEL_BLOCKS.map((px, index) => {
        const offset = Math.max(2, Math.round(px.size / 4));

        return (
          <Box
            key={index}
            sx={{
              position: "absolute",
              left: px.left,
              top: px.top,
              width: px.size,
              height: px.size,
              bgcolor: "primary.main",
              opacity: 0.16,
              boxShadow: (theme) =>
                `${offset}px ${offset}px 0px ${theme.palette.primary.dark}`,
              animation: `pixelFloat ${px.duration} steps(4) ${px.delay} infinite`,
              "@keyframes pixelFloat": {
                "0%, 100%": { transform: "translateY(0px)", opacity: 0.12 },
                "50%": { transform: "translateY(-20px)", opacity: 0.28 },
              },
            }}
          />
        );
      })}
    </>
  );
}
