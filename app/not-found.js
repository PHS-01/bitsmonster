import ExpandableButton from "@/components/ui/buttons/ExpandableButton";
import SurfaceCard from "@/components/ui/surfaces/SurfaceCard";
import ExploreOffIcon from "@mui/icons-material/ExploreOff";
import HomeIcon from "@mui/icons-material/Home";
import { Box, Typography } from "@mui/material";

export default function NotFound() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "60vh",
      }}
    >
      <SurfaceCard
        centered
        sx={{
          p: { xs: 3, sm: 5 },
          maxWidth: 480,
          width: "100%",
          gap: 2,
        }}
      >
        <ExploreOffIcon sx={{ fontSize: 56, color: "primary.main" }} />

        <Typography
          variant="h2"
          sx={{ fontWeight: "bold", color: "primary.main" }}
        >
          404
        </Typography>

        <Typography variant="h5" sx={{ fontWeight: "bold" }}>
          Página Não Encontrada
        </Typography>

        <ExpandableButton href="/" label="Voltar para o Início" sx={{ mt: 1 }}>
          <HomeIcon />
        </ExpandableButton>
      </SurfaceCard>
    </Box>
  );
}
