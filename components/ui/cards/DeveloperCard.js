import ExpandableButton from "@/components/ui/buttons/ExpandableButton";
import UserAvatar from "@/components/ui/display/UserAvatar";
import SurfaceCard from "@/components/ui/surfaces/SurfaceCard";
import GitHubIcon from "@mui/icons-material/GitHub";
import { Box, Typography } from "@mui/material";

export default function DeveloperCard({ name, initials, avatar, bio, github }) {
  return (
    <SurfaceCard
      sx={{
        p: 3,
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        alignItems: { xs: "flex-start", sm: "center" },
        gap: 2.5,
      }}
    >
      <UserAvatar src={avatar} name={name} initials={initials} size={64} />

      <Box sx={{ flex: 1 }}>
        <Typography variant="h6" sx={{ fontWeight: "bold", mb: 0.5 }}>
          {name}
        </Typography>

        <Typography variant="body2" sx={{ color: "text.secondary", mb: 1.5 }}>
          {bio}
        </Typography>

        {github && (
          <ExpandableButton
            component="a"
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            label="Perfil no GitHub"
          >
            <GitHubIcon />
          </ExpandableButton>
        )}
      </Box>
    </SurfaceCard>
  );
}
