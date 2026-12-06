"use client";

import ExpandableButton from "@/components/ui/buttons/ExpandableButton";
import ConfirmDialog from "@/components/ui/overlays/ConfirmDialog";
import { deleteMonster } from "@/lib/supabase/actionsMonsters";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { Alert, Box, Snackbar } from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function OwnerActions({ monsterId }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    setLoading(true);
    const result = await deleteMonster(monsterId);
    setLoading(false);

    if (result?.error) {
      setError(result.error);
      setOpen(false);
      return;
    }

    router.push("/monsters/my");
  }

  return (
    <>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <ExpandableButton href={`/monsters/${monsterId}/edit`} label="Editar">
          <EditIcon />
        </ExpandableButton>

        <ExpandableButton
          label="Excluir"
          color="error"
          onClick={() => setOpen(true)}
        >
          <DeleteIcon />
        </ExpandableButton>
      </Box>

      <ConfirmDialog
        open={open}
        title="Excluir monstro?"
        description="Essa ação não pode ser desfeita."
        confirmLabel="Excluir"
        confirmColor="error"
        loading={loading}
        onConfirm={handleDelete}
        onClose={() => setOpen(false)}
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
  );
}