import AdjustIcon from "@mui/icons-material/Adjust";
import BoltIcon from "@mui/icons-material/Bolt";
import GrassIcon from "@mui/icons-material/Grass";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import WaterDropIcon from "@mui/icons-material/WaterDrop";

export const ELEMENTS = {
  fire: {
    key: "fire",
    label: "Fogo",
    color: "#ef4444",
    Icon: LocalFireDepartmentIcon,
  },
  water: {
    key: "water",
    label: "Água",
    color: "#3b82f6",
    Icon: WaterDropIcon,
  },
  grass: {
    key: "grass",
    label: "Planta",
    color: "#22c55e",
    Icon: GrassIcon,
  },
  electric: {
    key: "electric",
    label: "Elétrico",
    color: "#eab308",
    Icon: BoltIcon,
  },
  normal: {
    key: "normal",
    label: "Normal",
    color: "#94a3b8",
    Icon: AdjustIcon,
  },
};

export const ELEMENT_LIST = Object.values(ELEMENTS);

export function getElementConfig(type) {
  const normalized = String(type || "normal")
    .trim()
    .toLowerCase();
  return ELEMENTS[normalized] || ELEMENTS.normal;
}
