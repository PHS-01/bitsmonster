"use client";

import ElementChip from "@/components/ui/display/ElementChip";
import MonsterSprite from "@/components/ui/display/MonsterSprite";
import StatBar from "@/components/ui/display/StatBar";
import ConfirmDialog from "@/components/ui/overlays/ConfirmDialog";
import { getElementConfig } from "@/lib/elements";
import { deleteMonster } from "@/lib/supabase/actionsMonsters";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import PersonIcon from "@mui/icons-material/Person";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import {
  Alert,
  Box,
  Card,
  CardActionArea,
  CardContent,
  IconButton,
  Snackbar,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const STAT_MAX = 150;

const STAT_CONFIG = [
  { key: "hp", label: "HP", color: "success" },
  { key: "attack", label: "Ataque", color: "error" },
  { key: "defense", label: "Defesa", color: "info" },
  { key: "speed", label: "Velocidade", color: "warning" },
];

const actionButtonSx = {
  width: 32,
  height: 32,
  border: "1px solid",
  borderColor: "divider",
  bgcolor: (theme) => alpha(theme.palette.background.paper, 0.85),
  backdropFilter: "blur(4px)",
  transition: "background-color 0.2s ease, color 0.2s ease",
};

export default function MonsterCard({
  monster,
  showOwnerActions = false,
  sx = [],
}) {
  const router = useRouter();
  const element = getElementConfig(monster.type);
  const imageSrc = monster.image_url || monster.sprite_url || monster.image;

  const isSystem = !monster.user_id;
  const creatorName = isSystem
    ? "Sistema"
    : monster.profiles?.username || "Treinador";

  // Atalhos só aparecem quando pedido e nunca em monstros do sistema
  const canManage = showOwnerActions && !isSystem;

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    setDeleting(true);
    try {
      const result = await deleteMonster(monster.id);
      setConfirmOpen(false);

      if (result?.error) {
        setError(result.error);
        return;
      }

      router.refresh();
    } catch (err) {
      setConfirmOpen(false);
      setError(err?.message || "Não foi possível excluir o monstro.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <Card
      elevation={0}
      className="monster-card"
      sx={[
        (theme) => {
          const elementColor =
            theme.palette.elements?.[element.key] || element.color;

          return {
            position: "relative",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            bgcolor: "background.paper",
            "--card-hover-border": elementColor,
            "--card-hover-shadow": `0 8px 24px ${alpha(elementColor, 0.22)}`,
            "&:hover": {
              borderColor: "var(--card-hover-border)",
              boxShadow: "var(--card-hover-shadow)",
            },
          };
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      <CardActionArea
        component={Link}
        href={`/monsters/${monster.id}`}
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          justifyContent: "flex-start",
        }}
      >
        <Box
          className="monster-card__stage"
          sx={(theme) => {
            const elementColor =
              theme.palette.elements?.[element.key] || element.color;

            return {
              position: "relative",
              height: 180,
              width: "100%",
              px: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: `radial-gradient(circle at center, ${alpha(elementColor, 0.16)} 0%, transparent 72%)`,
              borderBottom: "1px solid",
              borderColor: "divider",
              overflow: "hidden",
            };
          }}
        >
          <ElementChip
            type={monster.type}
            sx={{ position: "absolute", top: 12, right: 12 }}
          />

          <MonsterSprite
            src={imageSrc}
            alt={monster.name}
            type={monster.type}
            zoomOnHover
            sx={{ maxWidth: "75%" }}
          />
        </Box>

        <CardContent sx={{ flex: 1, width: "100%", p: 2.25 }}>
          <Box sx={{ mb: 2 }}>
            <Typography variant="h6" noWrap sx={{ fontWeight: 700 }}>
              {monster.name}
            </Typography>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.5,
                mt: 0.25,
                color: "text.secondary",
              }}
            >
              {isSystem ? (
                <SmartToyIcon sx={{ fontSize: 15 }} />
              ) : (
                <PersonIcon sx={{ fontSize: 15 }} />
              )}
              <Typography variant="caption" noWrap>
                {creatorName}
              </Typography>
            </Box>
          </Box>

          <Stack spacing={1.25}>
            {STAT_CONFIG.map(({ key, label, color }) => (
              <StatBar
                key={key}
                label={label}
                value={monster[key]}
                max={STAT_MAX}
                color={color}
              />
            ))}
          </Stack>
        </CardContent>
      </CardActionArea>

      {canManage && (
        <>
          {/* Fora do link: o clique aqui não navega para o card */}
          <Box
            onClick={(e) => e.stopPropagation()}
            sx={{
              position: "absolute",
              top: 12,
              left: 12,
              zIndex: 2,
              display: "flex",
              gap: 0.75,
            }}
          >
            <Tooltip title="Editar">
              <IconButton
                component={Link}
                href={`/monsters/${monster.id}/edit`}
                aria-label={`Editar ${monster.name}`}
                size="small"
                sx={{
                  ...actionButtonSx,
                  "&:hover": {
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                  },
                }}
              >
                <EditIcon sx={{ fontSize: 17 }} />
              </IconButton>
            </Tooltip>

            <Tooltip title="Excluir">
              <IconButton
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setConfirmOpen(true);
                }}
                aria-label={`Excluir ${monster.name}`}
                size="small"
                sx={{
                  ...actionButtonSx,
                  "&:hover": {
                    bgcolor: "error.main",
                    color: "error.contrastText",
                  },
                }}
              >
                <DeleteIcon sx={{ fontSize: 17 }} />
              </IconButton>
            </Tooltip>
          </Box>

          <ConfirmDialog
            open={confirmOpen}
            title={`Excluir ${monster.name}?`}
            description="Essa ação não pode ser desfeita."
            confirmLabel="Excluir"
            confirmColor="error"
            loading={deleting}
            onConfirm={handleDelete}
            onClose={() => setConfirmOpen(false)}
          />

          <Snackbar
            open={Boolean(error)}
            autoHideDuration={6000}
            onClose={() => setError("")}
            anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
          >
            <Alert severity="error" onClose={() => setError("")}>
              {error}
            </Alert>
          </Snackbar>
        </>
      )}
    </Card>
  );
}
