import IconBadge from "@/components/ui/display/IconBadge";
import SurfaceCard from "@/components/ui/surfaces/SurfaceCard";
import { Box, Typography } from "@mui/material";

export default function InfoCard({
  title,
  description,
  icon,
  iconSize = 72,
  children,
  sx = {},
}) {
  return (
    <SurfaceCard
      sx={{
        p: { xs: 3, sm: 4 },
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        alignItems: { xs: "flex-start", sm: "center" },
        gap: 3,
        ...sx,
      }}
    >
      {icon && <IconBadge size={iconSize}>{icon}</IconBadge>}

      <Box sx={{ flex: 1 }}>
        {title && (
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            {title}
          </Typography>
        )}

        {description && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ lineHeight: 1.7 }}
          >
            {description}
          </Typography>
        )}

        {children}
      </Box>
    </SurfaceCard>
  );
}
