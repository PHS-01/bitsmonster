import IconBadge from "@/components/ui/display/IconBadge";
import SurfaceCard from "@/components/ui/surfaces/SurfaceCard";
import { Box, Typography } from "@mui/material";

export default function TechCard({ name, role, description, icon }) {
  return (
    <SurfaceCard
      sx={{
        p: 3,
        display: "flex",
        flexDirection: "column",
        gap: 1.5,
        transition: "border-color 0.2s ease, transform 0.2s ease",
        "&:hover": {
          borderColor: "primary.main",
          transform: "translateY(-2px)",
        },
      }}
    >
      <IconBadge>{icon}</IconBadge>

      <Box>
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          {name}
        </Typography>
        <Typography
          variant="caption"
          sx={{ color: "primary.main", fontWeight: 600 }}
        >
          {role}
        </Typography>
      </Box>

      <Typography variant="body2" sx={{ color: "text.secondary" }}>
        {description}
      </Typography>
    </SurfaceCard>
  );
}
