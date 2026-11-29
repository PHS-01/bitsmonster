"use client";

import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import { Box, IconButton, InputBase, Tooltip } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { useRef, useState } from "react";

export default function SearchBar({
  value = "",
  onChange,
  placeholder = "Pesquisar...",
  tooltip = "Pesquisar",
  expandedWidth = { xs: "100%", sm: 300 },
}) {
  const [open, setOpen] = useState(Boolean(value));
  const inputRef = useRef(null);
  const theme = useTheme();

  const isPixelated = theme.custom?.pixelated ?? false;
  const isLightMode = theme.palette.mode === "light";
  const isLightPixel = isPixelated && isLightMode;

  const pixelBorderColor = isLightMode ? "text.primary" : "divider";
  const pixelActiveBorderColor = isLightMode ? "text.primary" : "primary.main";
  const pixelShadow = isLightMode
    ? `2px 2px 0px ${theme.palette.text.primary}`
    : "2px 2px 0px #040804";

  const isExpanded = open || Boolean(value);

  function handleOpen() {
    setOpen(true);
    setTimeout(() => inputRef.current?.focus(), 100);
  }

  function handleClearOrClose() {
    if (value) {
      onChange?.("");
      inputRef.current?.focus();
      return;
    }
    setOpen(false);
  }

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        width: isExpanded ? expandedWidth : 40,
        height: 40,
        borderRadius: isPixelated ? 0 : 1.5,
        border: isPixelated ? "2px solid" : "1px solid",
        borderColor: isPixelated
          ? isExpanded
            ? pixelActiveBorderColor
            : pixelBorderColor
          : isExpanded
            ? "primary.main"
            : "divider",
        bgcolor: "background.paper",
        ...(isPixelated && { boxShadow: pixelShadow }),
        overflow: "hidden",
        transition:
          "width 0.28s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease",
        "&:hover": {
          borderColor: isLightPixel
            ? "text.primary"
            : isExpanded
              ? "primary.main"
              : isPixelated
                ? "primary.main"
                : "text.secondary",
        },
      }}
    >
      {!isExpanded ? (
        <Tooltip title={tooltip} arrow>
          <IconButton
            onClick={handleOpen}
            aria-label={tooltip}
            sx={{
              width: "100%",
              height: "100%",
              borderRadius: isPixelated ? 0 : 1.5,
            }}
          >
            <SearchIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      ) : (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            width: "100%",
            px: 1.25,
            gap: 0.75,
          }}
        >
          <SearchIcon
            fontSize="small"
            sx={{
              color: isLightPixel ? "text.primary" : "primary.main",
              flexShrink: 0,
            }}
          />
          <InputBase
            inputRef={inputRef}
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                onChange?.("");
                setOpen(false);
              }
            }}
            placeholder={placeholder}
            inputProps={{ "aria-label": placeholder }}
            sx={{ flex: 1, fontSize: "0.9rem" }}
          />
          <IconButton
            size="small"
            onClick={handleClearOrClose}
            aria-label={value ? "Limpar busca" : "Fechar busca"}
            sx={{ borderRadius: isPixelated ? 0 : undefined }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>
      )}
    </Box>
  );
}
