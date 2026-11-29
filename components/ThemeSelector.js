"use client";

import AnimatedIconButton from "@/components/AnimatedIconButton";
import { useAppTheme } from "@/components/ThemeRegistry";
import { THEMES } from "@/lib/theme";
import BoltIcon from "@mui/icons-material/Bolt";
import CheckIcon from "@mui/icons-material/Check";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import PaletteIcon from "@mui/icons-material/Palette";
import VideogameAssetIcon from "@mui/icons-material/VideogameAsset";
import {
  Divider,
  ListItemIcon,
  ListItemText,
  ListSubheader,
  Menu,
  MenuItem,
} from "@mui/material";
import { useMemo, useState } from "react";

const THEME_ICONS = {
  light: LightModeIcon,
  dark: DarkModeIcon,
  gameboy: VideogameAssetIcon,
  gameboyDark: VideogameAssetIcon,
  neon: BoltIcon,
};

export default function ThemeSelector() {
  const { themeName, setThemeName } = useAppTheme();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const groupedThemes = useMemo(() => {
    const groups = new Map();

    Object.values(THEMES).forEach((theme) => {
      const category = theme.category || "Temas";
      if (!groups.has(category)) groups.set(category, []);
      groups.get(category).push(theme);
    });

    return Array.from(groups.entries());
  }, []);

  const currentTheme = THEMES[themeName] || THEMES.dark;
  const ActiveIcon = THEME_ICONS[currentTheme.id] || PaletteIcon;

  const handleOpen = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleSelect = (id) => {
    setThemeName(id);
    handleClose();
  };

  return (
    <>
      <AnimatedIconButton
        tooltip={`Tema: ${currentTheme.label}`}
        onClick={handleOpen}
        aria-label="Selecionar tema"
        aria-controls={open ? "theme-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
      >
        <ActiveIcon fontSize="small" />
      </AnimatedIconButton>

      <Menu
        id="theme-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{
          paper: {
            sx: { minWidth: 220, mt: 1 },
          },
        }}
      >
        {groupedThemes.flatMap(([category, items], index) => {
          const elements = [];

          if (index > 0) {
            elements.push(<Divider key={`div-${category}`} />);
          }

          elements.push(
            <ListSubheader
              key={`sub-${category}`}
              sx={{
                lineHeight: "32px",
                fontWeight: "bold",
                bgcolor: "transparent",
              }}
            >
              {category}
            </ListSubheader>,
          );

          items.forEach((item) => {
            const ItemIcon = THEME_ICONS[item.id] || PaletteIcon;
            const isSelected = themeName === item.id;

            elements.push(
              <MenuItem
                key={item.id}
                selected={isSelected}
                onClick={() => handleSelect(item.id)}
              >
                <ListItemIcon>
                  <ItemIcon
                    fontSize="small"
                    color={isSelected ? "primary" : undefined}
                  />
                </ListItemIcon>
                <ListItemText primary={item.label} />
                {isSelected && (
                  <CheckIcon fontSize="small" color="primary" sx={{ ml: 1 }} />
                )}
              </MenuItem>,
            );
          });

          return elements;
        })}
      </Menu>
    </>
  );
}
