"use client";

import AnimatedIconButton from "@/components/ui/buttons/AnimatedIconButton";
import ElementChip from "@/components/ui/display/ElementChip";
import StatLine from "@/components/ui/display/StatLine";
import DropdownMenu, { useMenu } from "@/components/ui/overlays/DropdownMenu";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import PersonIcon from "@mui/icons-material/Person";
import { Box, Divider, Stack, Typography } from "@mui/material";

const STAT_BARS = [
  { key: "hp", label: "HP", color: "success.main" },
  { key: "attack", label: "Ataque", color: "error.main" },
  { key: "defense", label: "Defesa", color: "info.main" },
  { key: "speed", label: "Velocidade", color: "warning.main" },
];

export default function MonsterInfoMenu({ monster, buttonSx }) {
  const menu = useMenu();

  if (!monster) return null;

  const header = (
    <Box sx={{ px: 2, py: 1.5, width: 280, maxWidth: "100%" }}>
      <Stack
        direction="row"
        spacing={2}
        sx={{
          width: "100%",
          alignItems: "flex-start",
          justifyContent: "space-between",
        }}
      >
        <Typography
          variant="subtitle1"
          noWrap
          sx={{ flex: 1, minWidth: 0, fontWeight: 800 }}
        >
          {monster.name}
        </Typography>

        <ElementChip type={monster.type} sx={{ flexShrink: 0 }} />
      </Stack>

      {monster.description && (
        <Typography
          variant="caption"
          sx={{
            mt: 0.75,
            color: "text.secondary",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {monster.description}
        </Typography>
      )}

      <Divider sx={{ my: 1.5 }} />

      <Stack spacing={1.25} sx={{ width: "100%" }}>
        {STAT_BARS.map(({ key, label, color }) => (
          <StatLine
            key={key}
            label={label}
            value={monster[key]}
            color={color}
          />
        ))}
      </Stack>

      <Stack
        direction="row"
        spacing={2}
        sx={{
          width: "100%",
          mt: 1.5,
          pt: 1.25,
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px dashed",
          borderColor: "divider",
        }}
      >
        <Stack direction="row" spacing={0.75} sx={{ alignItems: "baseline" }}>
          <Typography variant="caption" sx={{ color: "text.secondary" }}>
            Peso:
          </Typography>
          <Typography variant="caption" sx={{ fontWeight: 700 }}>
            {monster.weight ?? "-"} kg
          </Typography>
        </Stack>

        <Stack direction="row" spacing={0.75} sx={{ alignItems: "baseline" }}>
          <Typography variant="caption" sx={{ color: "text.secondary" }}>
            Altura:
          </Typography>
          <Typography variant="caption" sx={{ fontWeight: 700 }}>
            {monster.height ?? "-"} m
          </Typography>
        </Stack>
      </Stack>
    </Box>
  );

  const footer = (
    <Box
      sx={{
        px: 2,
        py: 1,
        display: "flex",
        alignItems: "center",
        gap: 0.75,
        color: "text.secondary",
      }}
    >
      <PersonIcon sx={{ fontSize: 16, flexShrink: 0 }} />
      <Typography variant="caption" noWrap>
        Criado por <strong>{monster.profiles?.username || "Treinador"}</strong>
      </Typography>
    </Box>
  );

  return (
    <>
      <AnimatedIconButton
        className="bordered"
        tooltip="Atributos do monstro"
        onClick={(e) => {
          e.stopPropagation();
          menu.onOpen(e);
        }}
        aria-label={`Informações de ${monster.name}`}
        aria-controls={menu.open ? menu.id : undefined}
        aria-haspopup="true"
        aria-expanded={menu.open ? "true" : undefined}
        sx={[
          (theme) => ({
            bgcolor: "background.paper",
            ...(!theme.custom?.pixelated && {
              border: "1px solid",
              borderColor: "divider",
              boxShadow: 1,
            }),
            "&:hover": { bgcolor: "action.hover" },
          }),
          ...(Array.isArray(buttonSx) ? buttonSx : buttonSx ? [buttonSx] : []),
        ]}
      >
        <InfoOutlinedIcon fontSize="small" />
      </AnimatedIconButton>

      <DropdownMenu
        id={menu.id}
        anchorEl={menu.anchorEl}
        onClose={menu.onClose}
        onClick={(e) => e.stopPropagation()}
        header={header}
        footer={footer}
        minWidth={280}
      />
    </>
  );
}
