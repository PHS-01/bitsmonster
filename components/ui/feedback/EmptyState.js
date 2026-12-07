import SurfaceCard from "@/components/ui/surfaces/SurfaceCard";
import { Box, Typography } from "@mui/material";

export default function EmptyState({
  icon,
  title,
  description,
  action,
  sx = [],
}) {
  return (
    <SurfaceCard
      centered
      variant="elevation"
      elevation={0}
      className="empty-state"
      sx={[
        {
          p: { xs: 4, sm: 6 },
          border: "1px dashed",
          borderColor: "divider",
          borderRadius: 3,
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {icon && <Box sx={{ mb: 1.5, color: "text.secondary" }}>{icon}</Box>}

      <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
        {title}
      </Typography>

      {description && (
        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            maxWidth: 440,
            mb: action ? 2.5 : 0,
          }}
        >
          {description}
        </Typography>
      )}

      {action && <Box>{action}</Box>}
    </SurfaceCard>
  );
}
