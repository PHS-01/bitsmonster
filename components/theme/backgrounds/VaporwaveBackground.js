"use client";

import { Box } from "@mui/material";

const VAPORWAVE_STARS = [
  {
    left: "6%",
    top: "10%",
    size: 3,
    color: "#ffffff",
    duration: "2.4s",
    delay: "0s",
  },
  {
    left: "12%",
    top: "24%",
    size: 4,
    color: "#05d9e8",
    duration: "3.2s",
    delay: "-1.1s",
  },
  {
    left: "18%",
    top: "14%",
    size: 2,
    color: "#ff2a85",
    duration: "2.1s",
    delay: "-0.5s",
  },
  {
    left: "24%",
    top: "34%",
    size: 3,
    color: "#ffffff",
    duration: "3.8s",
    delay: "-2.2s",
  },
  {
    left: "30%",
    top: "12%",
    size: 4,
    color: "#05d9e8",
    duration: "2.9s",
    delay: "-1.7s",
  },
  {
    left: "35%",
    top: "26%",
    size: 2,
    color: "#ffffff",
    duration: "2.5s",
    delay: "-0.8s",
  },
  {
    left: "41%",
    top: "8%",
    size: 3,
    color: "#ff2a85",
    duration: "3.5s",
    delay: "-2.6s",
  },
  {
    left: "58%",
    top: "9%",
    size: 3,
    color: "#05d9e8",
    duration: "2.7s",
    delay: "-1.3s",
  },
  {
    left: "64%",
    top: "22%",
    size: 4,
    color: "#ffffff",
    duration: "3.4s",
    delay: "-0.4s",
  },
  {
    left: "69%",
    top: "13%",
    size: 2,
    color: "#ff2a85",
    duration: "2.2s",
    delay: "-1.9s",
  },
  {
    left: "75%",
    top: "30%",
    size: 3,
    color: "#05d9e8",
    duration: "3.9s",
    delay: "-2.8s",
  },
  {
    left: "81%",
    top: "11%",
    size: 4,
    color: "#ffffff",
    duration: "2.6s",
    delay: "-0.9s",
  },
  {
    left: "87%",
    top: "25%",
    size: 3,
    color: "#ff2a85",
    duration: "3.1s",
    delay: "-1.5s",
  },
  {
    left: "92%",
    top: "15%",
    size: 2,
    color: "#05d9e8",
    duration: "2.3s",
    delay: "-2.1s",
  },
  {
    left: "15%",
    top: "44%",
    size: 3,
    color: "#05d9e8",
    duration: "3.6s",
    delay: "-1.4s",
  },
  {
    left: "84%",
    top: "42%",
    size: 3,
    color: "#ff2a85",
    duration: "3.3s",
    delay: "-0.7s",
  },
];

function PalmTreeSVG({ flip = false }) {
  return (
    <Box
      component="svg"
      viewBox="0 0 200 260"
      sx={{
        height: { xs: "48vh", sm: "58vh", md: "66vh" },
        width: "auto",
        display: "block",
        transform: flip ? "scaleX(-1)" : "none",
        transformOrigin: "bottom center",
        animation: "palmSway 6s ease-in-out infinite",
        "@keyframes palmSway": {
          "0%, 100%": { transform: `${flip ? "scaleX(-1)" : ""} rotate(0deg)` },
          "50%": { transform: `${flip ? "scaleX(-1)" : ""} rotate(2.5deg)` },
        },
      }}
    >
      <path
        d="M92 260 Q98 170 112 95 L122 97 Q110 170 108 260 Z"
        fill="currentColor"
      />
      <path
        d="M116 96 C85 68, 45 75, 22 98 C50 86, 82 88, 112 102 Z"
        fill="currentColor"
      />
      <path
        d="M116 95 C95 52, 60 40, 32 52 C62 52, 90 66, 114 98 Z"
        fill="currentColor"
      />
      <path
        d="M118 94 C115 48, 95 24, 72 20 C94 34, 108 58, 116 96 Z"
        fill="currentColor"
      />
      <path
        d="M119 95 C140 52, 172 42, 195 56 C168 54, 142 68, 120 98 Z"
        fill="currentColor"
      />
      <path
        d="M120 97 C152 72, 182 82, 198 106 C174 92, 146 90, 121 103 Z"
        fill="currentColor"
      />
    </Box>
  );
}

export default function VaporwaveBackground() {
  return (
    <>
      {VAPORWAVE_STARS.map((star, index) => (
        <Box
          key={index}
          sx={{
            position: "absolute",
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            borderRadius: "50%",
            bgcolor: star.color,
            boxShadow: `0 0 ${star.size * 3}px ${star.color}`,
            animation: `starTwinkle ${star.duration} ease-in-out ${star.delay} infinite`,
            "@keyframes starTwinkle": {
              "0%, 100%": { opacity: 0.05, transform: "scale(0.8)" },
              "50%": { opacity: 0.9, transform: "scale(1.25)" },
            },
          }}
        />
      ))}

      <Box
        sx={{
          position: "absolute",
          top: { xs: "14%", md: "11%" },
          left: "50%",
          transform: "translateX(-50%)",
          width: { xs: 250, sm: 340, md: 420 },
          height: { xs: 250, sm: 340, md: 420 },
          borderRadius: "50%",
          opacity: 0.34,
          background:
            "linear-gradient(180deg, #ff2a85 0%, #ff7b00 55%, #ffe600 100%)",
          boxShadow: "0 0 70px rgba(255, 42, 133, 0.5)",
          WebkitMaskImage:
            "repeating-linear-gradient(to bottom, #000 0px, #000 14px, transparent 14px, transparent 20px)",
          maskImage:
            "repeating-linear-gradient(to bottom, #000 0px, #000 14px, transparent 14px, transparent 20px)",
          WebkitMaskSize: "100% 20px",
          maskSize: "100% 20px",
          animation: "sunStripesDown 1.4s linear infinite",
          "@keyframes sunStripesDown": {
            "0%": { WebkitMaskPosition: "0px 0px", maskPosition: "0px 0px" },
            "100%": {
              WebkitMaskPosition: "0px 20px",
              maskPosition: "0px 20px",
            },
          },
        }}
      />

      <Box
        sx={{
          position: "absolute",
          bottom: -14,
          left: { xs: -45, sm: -20, md: 0 },
          color: "#05d9e8",
          opacity: 0.34,
        }}
      >
        <PalmTreeSVG />
      </Box>

      <Box
        sx={{
          position: "absolute",
          bottom: -14,
          right: { xs: -45, sm: -20, md: 0 },
          color: "#ff2a85",
          opacity: 0.34,
        }}
      >
        <PalmTreeSVG flip />
      </Box>

      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "repeating-linear-gradient(to bottom, rgba(255, 255, 255, 0) 0px, rgba(255, 255, 255, 0) 2px, rgba(5, 217, 232, 0.06) 3px, rgba(0, 0, 0, 0.28) 4px)",
        }}
      />
    </>
  );
}
