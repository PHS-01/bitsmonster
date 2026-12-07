"use client";

import AnimatedIconButton from "@/components/ui/buttons/AnimatedIconButton";
import BackspaceIcon from "@mui/icons-material/Backspace";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import { Box, InputBase } from "@mui/material";
import { useRef, useState } from "react";

const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

function resolveMaxWidth(expandedWidth) {
  if (typeof expandedWidth === "object" && expandedWidth !== null) {
    return Object.fromEntries(
      Object.entries(expandedWidth).map(([bp, val]) => [
        bp,
        val === "100%" ? "640px" : val,
      ]),
    );
  }
  return expandedWidth === "100%" ? "640px" : expandedWidth;
}

export default function SearchBar({
  value = "",
  onChange,
  placeholder = "Pesquisar...",
  tooltip = "Pesquisar",
  expandedWidth = { xs: "100%", sm: 320 },
  className = "",
  sx = [],
}) {
  const [open, setOpen] = useState(Boolean(value));
  const inputRef = useRef(null);

  const isExpanded = open || Boolean(value);
  const actionLabel = value ? "Limpar busca" : "Fechar busca";

  function handleOpen() {
    setOpen(true);
    setTimeout(() => inputRef.current?.focus(), 80);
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
      sx={[
        {
          display: "flex",
          alignItems: "center",
          width: "100%",
          maxWidth: isExpanded ? resolveMaxWidth(expandedWidth) : 40,
          transition: `max-width 0.32s ${EASING}`,
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      <Box
        className={`search-bar ${className}`.trim()}
        aria-hidden={!isExpanded}
        sx={{
          flex: 1,
          minWidth: 0,
          display: "flex",
          alignItems: "center",
          height: 40,
          px: isExpanded ? 1.25 : 0,
          mr: isExpanded ? 1 : 0,
          gap: 0.75,
          borderRadius: 1.5,
          border: "1px solid",
          borderColor: "primary.main",
          bgcolor: "background.paper",
          overflow: "hidden",
          opacity: isExpanded ? 1 : 0,
          visibility: isExpanded ? "visible" : "hidden",
          pointerEvents: isExpanded ? "auto" : "none",
          transition: isExpanded
            ? `padding 0.3s ${EASING}, margin-right 0.3s ${EASING}, opacity 0.22s ease 0.05s, visibility 0s`
            : `padding 0.28s ${EASING}, margin-right 0.28s ${EASING}, opacity 0.16s ease, visibility 0s linear 0.28s`,
        }}
      >
        <SearchIcon sx={{ color: "primary.main", flexShrink: 0 }} />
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
          inputProps={{
            "aria-label": placeholder,
            tabIndex: isExpanded ? 0 : -1,
          }}
          sx={{
            flex: 1,
            minWidth: 0,
            fontSize: "1.0rem",
            "& input": { minWidth: 0, width: "100%" },
          }}
        />
      </Box>

      <AnimatedIconButton
        tooltip={isExpanded ? actionLabel : tooltip}
        onClick={isExpanded ? handleClearOrClose : handleOpen}
        aria-label={isExpanded ? actionLabel : tooltip}
        sx={{ flexShrink: 0 }}
      >
        {!isExpanded ? (
          <SearchIcon />
        ) : value ? (
          <BackspaceIcon />
        ) : (
          <CloseIcon />
        )}
      </AnimatedIconButton>
    </Box>
  );
}
