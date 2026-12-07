import SurfaceCard from "@/components/ui/surfaces/SurfaceCard";
import { Chip, Typography } from "@mui/material";

export default function HeroCard({
  badge,
  title,
  subtitle,
  children,
  sx = [],
}) {
  return (
    <SurfaceCard
      centered
      sx={[
        {
          p: { xs: 3, sm: 5, md: 6 },
          gap: 2.5,
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {badge && (
        <Chip
          label={badge}
          color="primary"
          variant="outlined"
          size="small"
          sx={{
            fontWeight: 700,
            letterSpacing: "0.8px",
          }}
        />
      )}

      {title && (
        <Typography
          variant="h2"
          sx={{
            fontWeight: "bold",
            color: "primary.main",
            fontSize: { xs: "2.25rem", sm: "3rem", md: "3.5rem" },
            lineHeight: 1.2,
          }}
        >
          {title}
        </Typography>
      )}

      {subtitle && (
        <Typography
          variant="body1"
          sx={{
            color: "text.secondary",
            maxWidth: 640,
            fontSize: "1.05rem",
            lineHeight: 1.7,
          }}
        >
          {subtitle}
        </Typography>
      )}

      {children}
    </SurfaceCard>
  );
}
