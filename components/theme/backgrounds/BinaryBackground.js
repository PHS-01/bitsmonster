"use client";

import { Box } from "@mui/material";

const BINARY_PARTICLES = [
  { char: "0", left: "3%", duration: "9s", delay: "0s", size: "1.15rem" },
  { char: "1", left: "8%", duration: "11s", delay: "-3s", size: "0.95rem" },
  { char: "1", left: "13%", duration: "8.5s", delay: "-6s", size: "1.25rem" },
  { char: "0", left: "18%", duration: "10s", delay: "-1.5s", size: "1.05rem" },
  { char: "0", left: "23%", duration: "12s", delay: "-8s", size: "1.2rem" },
  { char: "1", left: "28%", duration: "9.5s", delay: "-4s", size: "0.9rem" },
  { char: "0", left: "34%", duration: "11.5s", delay: "-9.5s", size: "1.3rem" },
  { char: "1", left: "39%", duration: "8.8s", delay: "-2.5s", size: "1rem" },
  { char: "0", left: "44%", duration: "10.5s", delay: "-7s", size: "1.15rem" },
  { char: "1", left: "49%", duration: "9.2s", delay: "-5s", size: "1.1rem" },
  { char: "0", left: "54%", duration: "12.5s", delay: "-1s", size: "1.25rem" },
  { char: "1", left: "59%", duration: "8.2s", delay: "-6.5s", size: "0.95rem" },
  { char: "0", left: "64%", duration: "10.8s", delay: "-3.5s", size: "1.2rem" },
  { char: "1", left: "69%", duration: "9.6s", delay: "-8.5s", size: "1rem" },
  { char: "0", left: "74%", duration: "11.2s", delay: "-2s", size: "1.15rem" },
  { char: "1", left: "79%", duration: "8.6s", delay: "-5.5s", size: "1.3rem" },
  { char: "0", left: "84%", duration: "10.2s", delay: "-9s", size: "0.95rem" },
  { char: "1", left: "89%", duration: "9.4s", delay: "-4.5s", size: "1.1rem" },
  { char: "0", left: "93%", duration: "11.8s", delay: "-7.5s", size: "1.2rem" },
  { char: "1", left: "97%", duration: "8.9s", delay: "-1.2s", size: "1rem" },
];

export default function BinaryBackground({ opacity = 0.3 }) {
  return (
    <>
      {BINARY_PARTICLES.map((bit, index) => (
        <Box
          key={index}
          sx={{
            position: "absolute",
            left: bit.left,
            bottom: "-10%",
            fontFamily: "monospace",
            fontWeight: 700,
            fontSize: bit.size,
            color: "primary.main",
            opacity: 0,
            userSelect: "none",
            animation: `floatBits ${bit.duration} linear ${bit.delay} infinite`,
            "@keyframes floatBits": {
              "0%": { transform: "translateY(0vh)", opacity: 0 },
              "12%": { opacity },
              "88%": { opacity },
              "100%": { transform: "translateY(-115vh)", opacity: 0 },
            },
          }}
        >
          {bit.char}
        </Box>
      ))}
    </>
  );
}
