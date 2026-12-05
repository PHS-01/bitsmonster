"use client";

import { useAppTheme } from "@/components/theme/ThemeRegistry";
import AnimatedIconButton from "@/components/ui/buttons/AnimatedIconButton";
import DropdownMenu, { useMenu } from "@/components/ui/overlays/DropdownMenu";
import { THEMES } from "@/lib/theme";
import BoltIcon from "@mui/icons-material/Bolt";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import PaletteIcon from "@mui/icons-material/Palette";
import VideogameAssetIcon from "@mui/icons-material/VideogameAsset";

const THEME_GROUPS = [
  {
    category: "Padrão",
    items: [
      { id: "light", Icon: LightModeIcon },
      { id: "dark", Icon: DarkModeIcon },
    ],
  },
  {
    category: "Retrô",
    items: [
      { id: "gameboy", Icon: VideogameAssetIcon },
      { id: "gameboyDark", Icon: VideogameAssetIcon },
    ],
  },
  {
    category: "Especial",
    items: [{ id: "neon", Icon: BoltIcon }],
  },
];

const ALL_ITEMS = THEME_GROUPS.flatMap((group) => group.items);

export default function ThemeSelector() {
  const { themeName, setThemeName } = useAppTheme();
  const menu = useMenu();

  const currentTheme = THEMES[themeName] || THEMES.dark;
  const ActiveIcon =
    ALL_ITEMS.find((item) => item.id === currentTheme.id)?.Icon || PaletteIcon;

  const groups = THEME_GROUPS.map((group) => ({
    category: group.category,
    items: group.items
      .filter(({ id }) => Boolean(THEMES[id]))
      .map(({ id, Icon }) => ({
        id,
        label: THEMES[id].label,
        Icon,
        selected: themeName === id,
        onClick: () => setThemeName(id),
      })),
  }));

  return (
    <>
      <AnimatedIconButton
        tooltip={`Tema: ${currentTheme.label}`}
        onClick={menu.onOpen}
        aria-label="Selecionar tema"
        aria-controls={menu.open ? menu.id : undefined}
        aria-haspopup="true"
        aria-expanded={menu.open ? "true" : undefined}
      >
        <ActiveIcon />
      </AnimatedIconButton>

      <DropdownMenu
        id={menu.id}
        anchorEl={menu.anchorEl}
        onClose={menu.onClose}
        groups={groups}
      />
    </>
  );
}
