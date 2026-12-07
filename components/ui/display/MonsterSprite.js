"use client";

import ElementOrb from "@/components/ui/feedback/ElementOrb";
import { Box } from "@mui/material";
import { useState } from "react";

export default function MonsterSprite({
  src,
  alt = "Monstro",
  type,
  fallbackIcon,
  size = 132,
  fallbackSize = 76,
  zoomOnHover = false,
  className = "",
  sx = [],
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const showImage = Boolean(src) && failedSrc !== src;

  if (showImage) {
    return (
      <Box
        component="img"
        src={src}
        alt={alt}
        onError={() => setFailedSrc(src)}
        className={`monster-sprite__img ${className}`.trim()}
        sx={[
          {
            maxHeight: size,
            maxWidth: "100%",
            objectFit: "contain",
            ...(zoomOnHover && {
              transition: "transform 0.25s ease",
              ".MuiCardActionArea-root:hover &, &:hover": {
                transform: "scale(1.06)",
              },
            }),
          },
          ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
        ]}
      />
    );
  }

  return (
    <ElementOrb
      type={type}
      size={fallbackSize}
      iconSize={Math.round(fallbackSize * 0.5)}
      pulse={false}
      className={className}
      sx={sx}
    >
      {fallbackIcon}
    </ElementOrb>
  );
}
