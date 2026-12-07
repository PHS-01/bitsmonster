"use client";

import ExpandableButton from "@/components/ui/buttons/ExpandableButton";
import CheckIcon from "@mui/icons-material/Check";
import EditIcon from "@mui/icons-material/Edit";
import { Box, Collapse, Typography } from "@mui/material";
import { useState } from "react";

export default function EditableField({
  label,
  display,
  editable = true,
  children,
}) {
  const [open, setOpen] = useState(false);

  if (!editable) return children;

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1.5,
        }}
      >
        <Box sx={{ minWidth: 0, flex: 1 }}>
          {label && (
            <Typography
              variant="caption"
              sx={{
                display: "block",
                color: "text.secondary",
                fontWeight: 700,
                textTransform: "uppercase",
              }}
            >
              {label}
            </Typography>
          )}
          {display}
        </Box>

        <ExpandableButton
          label={open ? "Concluir" : "Editar"}
          color={open ? "success" : "primary"}
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
        >
          {open ? <CheckIcon /> : <EditIcon />}
        </ExpandableButton>
      </Box>

      <Collapse in={open} unmountOnExit>
        <Box sx={{ pt: 1.5 }}>{children}</Box>
      </Collapse>
    </Box>
  );
}
