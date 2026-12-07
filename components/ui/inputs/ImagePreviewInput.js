"use client";

import MonsterSprite from "@/components/ui/display/MonsterSprite";
import SurfaceCard from "@/components/ui/surfaces/SurfaceCard";
import { getElementConfig } from "@/lib/elements";
import { ACCEPTED_IMAGE_TYPES, validateImage } from "@/lib/supabase/storage";
import CloseIcon from "@mui/icons-material/Close";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import { Box, IconButton, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { useEffect, useRef, useState } from "react";

export default function ImagePreviewInput({
  value = "", // image_url já salva (edição)
  file = null, // File recém-selecionado
  onFileChange, // (file) => void
  onRemove, // limpa arquivo e URL
  onError, // (mensagem) => void
  type,
  name = "monstro",
}) {
  const element = getElementConfig(type);
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(null);
  const [prevFile, setPrevFile] = useState(null);
  const [dragging, setDragging] = useState(false);

  // Gera o preview local quando o arquivo muda (sem setState dentro de effect)
  if (file !== prevFile) {
    setPrevFile(file);
    setPreview(file ? URL.createObjectURL(file) : null);
  }

  // Libera a URL temporária quando ela é trocada ou o componente sai da tela
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function handleFile(selected) {
    if (!selected) return;
    const message = validateImage(selected);
    if (message) {
      onError?.(message);
      return;
    }
    onError?.("");
    onFileChange?.(selected);
  }

  const src = preview || value || undefined;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
      <SurfaceCard
        role="button"
        tabIndex={0}
        aria-label="Enviar ou alterar a imagem do monstro"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFile(e.dataTransfer.files?.[0]);
        }}
        // IMPORTANTE: o SurfaceCard espalha o sx, então ele precisa ser um objeto (não função)
        sx={{
          position: "relative",
          width: { xs: "100%", md: 320 },
          minHeight: { xs: 250, md: 320 },
          p: 0,
          display: "flex",
          overflow: "hidden",
          cursor: "pointer",
          borderColor: dragging ? "primary.main" : undefined,
          borderStyle: dragging ? "dashed" : undefined,
          "&:hover .upload-overlay, &:focus-visible .upload-overlay": {
            opacity: 1,
          },
          "&:focus-visible": {
            outline: (theme) => `2px solid ${theme.palette.primary.main}`,
            outlineOffset: 2,
          },
        }}
      >
        <Box
          sx={(theme) => {
            const elColor =
              theme.palette.elements?.[element.key] || element.color;
            return {
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              p: 3,
              background: `radial-gradient(circle at center, ${alpha(elColor, 0.18)} 0%, transparent 72%)`,
            };
          }}
        >
          <MonsterSprite
            src={src}
            alt={name}
            type={type}
            size={210}
            fallbackSize={112}
          />
        </Box>

        {/* Badge de upload: aparece no hover/foco (e sempre visível se não houver imagem) */}
        <Box
          className="upload-overlay"
          sx={(theme) => ({
            position: "absolute",
            left: "50%",
            bottom: 12,
            transform: "translateX(-50%)",
            display: "flex",
            alignItems: "center",
            gap: 0.75,
            px: 1.5,
            py: 0.5,
            borderRadius: `${theme.shape.borderRadius}px`,
            bgcolor: alpha(theme.palette.background.paper, 0.92),
            border: `1px solid ${theme.palette.divider}`,
            color: "text.primary",
            opacity: src ? 0 : 1,
            transition: "opacity 0.2s ease",
            pointerEvents: "none",
          })}
        >
          <PhotoCameraIcon fontSize="small" />
          <Typography variant="caption">
            {src ? "Alterar imagem" : "Enviar imagem"}
          </Typography>
        </Box>

        {src && (
          <IconButton
            size="small"
            aria-label="Remover imagem"
            onClick={(e) => {
              e.stopPropagation(); // não abre o seletor de arquivos
              onRemove?.();
            }}
            sx={(theme) => ({
              position: "absolute",
              top: 8,
              right: 8,
              bgcolor: alpha(theme.palette.background.paper, 0.92),
              border: `1px solid ${theme.palette.divider}`,
              "&:hover": { bgcolor: "background.paper" },
            })}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        )}

        <input
          ref={inputRef}
          type="file"
          hidden
          accept={ACCEPTED_IMAGE_TYPES.join(",")}
          onChange={(e) => {
            handleFile(e.target.files?.[0]);
            e.target.value = ""; // permite escolher o mesmo arquivo de novo
          }}
        />
      </SurfaceCard>

      <Typography variant="caption" color="text.secondary">
        Clique no sprite para enviar ou alterar a imagem (PNG, JPG, WEBP ou
        GIF, até 2 MB)
      </Typography>
    </Box>
  );
}