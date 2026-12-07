"use client";

import ExpandableButton from "@/components/ui/buttons/ExpandableButton";
import ElementChip from "@/components/ui/display/ElementChip";
import StatBar from "@/components/ui/display/StatBar";
import EditableField from "@/components/ui/inputs/EditableField";
import FormInput from "@/components/ui/inputs/FormInput";
import ImagePreviewInput from "@/components/ui/inputs/ImagePreviewInput";
import StatLineInput from "@/components/ui/inputs/StatLineInput";
import ConfirmDialog from "@/components/ui/overlays/ConfirmDialog";
import SurfaceCard from "@/components/ui/surfaces/SurfaceCard";
import { MAX_TOTAL_POINTS, STAT_MAX, STAT_MIN } from "@/lib/constants/monsters";
import { ELEMENT_LIST } from "@/lib/elements";
import { createMonster, updateMonster } from "@/lib/supabase/actionsMonsters";
import { removeMonsterImage, uploadMonsterImage } from "@/lib/supabase/storage";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SaveIcon from "@mui/icons-material/Save";
import {
  Alert,
  Box,
  Divider,
  MenuItem,
  Stack,
  Typography,
} from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";

const BAR_MAX = 150;

const STAT_CONFIG = [
  { key: "hp", label: "HP", color: "success" },
  { key: "attack", label: "Ataque", color: "error" },
  { key: "defense", label: "Defesa", color: "info" },
  { key: "speed", label: "Velocidade", color: "warning" },
];

function toInitial(monster) {
  return {
    name: monster?.name ?? "",
    description: monster?.description ?? "",
    type: monster?.type ?? "normal",
    image_url: monster?.image_url ?? "",
    weight: monster?.weight != null ? String(monster.weight) : "",
    height: monster?.height != null ? String(monster.height) : "",
    hp: Number(monster?.hp ?? STAT_MIN),
    attack: Number(monster?.attack ?? STAT_MIN),
    defense: Number(monster?.defense ?? STAT_MIN),
    speed: Number(monster?.speed ?? STAT_MIN),
  };
}

export default function MonsterForm({ mode = "create", monster }) {
  const router = useRouter();
  const isEdit = mode === "edit";

  const [values, setValues] = useState(() => toInitial(monster));
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [imageFile, setImageFile] = useState(null);

  const setText = (key) => (e) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));
  const setStat = (key) => (n) => setValues((v) => ({ ...v, [key]: n }));

  const total = STAT_CONFIG.reduce((sum, { key }) => sum + values[key], 0);
  const remaining = MAX_TOTAL_POINTS - total;

  async function submit() {
    setSaving(true);
    setError("");

    let uploadedUrl = null;

    try {
      let imageUrl = values.image_url;
      if (imageFile) {
        uploadedUrl = await uploadMonsterImage(imageFile);
        imageUrl = uploadedUrl;
      }

      const payload = { ...values, image_url: imageUrl };
      const result = isEdit
        ? await updateMonster(monster.id, payload)
        : await createMonster(payload);

      if (result?.error) {
        // salvar falhou: apaga o arquivo recém-enviado para não deixar lixo no bucket
        if (uploadedUrl) await removeMonsterImage(uploadedUrl);
        setError(result.error);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      // edição: remove a imagem antiga se foi trocada ou removida
      if (isEdit && monster.image_url && monster.image_url !== imageUrl) {
        await removeMonsterImage(monster.image_url);
      }

      router.push(`/monsters/${isEdit ? monster.id : result.data.id}`);
    } catch (err) {
      if (uploadedUrl) await removeMonsterImage(uploadedUrl);
      setError(err.message || "Não foi possível enviar a imagem.");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setSaving(false);
      setConfirmOpen(false);
    }
  }

  function handleSaveClick() {
    if (isEdit) setConfirmOpen(true);
    else submit();
  }

  return (
    <Box
      sx={{
        position: "relative",
        zIndex: 1,
        display: "flex",
        flexDirection: "column",
        gap: 3,
      }}
    >
      {/* Barra superior */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <ExpandableButton
          href={isEdit ? `/monsters/${monster.id}` : "/monsters/my"}
          label="Voltar"
        >
          <ArrowBackIcon />
        </ExpandableButton>

        <ExpandableButton
          label={isEdit ? "Salvar alterações" : "Criar monstro"}
          onClick={handleSaveClick}
          disabled={saving}
        >
          <SaveIcon />
        </ExpandableButton>
      </Box>

      {error && <Alert severity="error">{error}</Alert>}

      {/* Foto + dados */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "stretch",
          gap: 3,
        }}
      >
        <ImagePreviewInput
          value={values.image_url}
          file={imageFile}
          onFileChange={setImageFile}
          onRemove={() => {
            setImageFile(null);
            setValues((v) => ({ ...v, image_url: "" }));
          }}
          onError={setError}
          type={values.type}
          name={values.name || "monstro"}
        />

        <SurfaceCard
          sx={{
            flex: 1,
            minWidth: 0,
            p: { xs: 3, sm: 4 },
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 2,
          }}
        >
          <EditableField
            label="Elemento"
            editable={isEdit}
            display={<ElementChip type={values.type} size="medium" />}
          >
            <FormInput
              select
              label="Elemento"
              value={values.type}
              onChange={setText("type")}
            >
              {ELEMENT_LIST.map(({ key, label }) => (
                <MenuItem key={key} value={key}>
                  {label}
                </MenuItem>
              ))}
            </FormInput>
          </EditableField>

          <EditableField
            label="Nome"
            editable={isEdit}
            display={
              <Typography
                variant="h4"
                fontWeight={800}
                sx={{ wordBreak: "break-word" }}
              >
                {values.name || "—"}
              </Typography>
            }
          >
            <FormInput
              label="Nome"
              placeholder="Ex.: Flamix"
              value={values.name}
              onChange={setText("name")}
              required
            />
          </EditableField>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: 1.5,
            }}
          >
            <EditableField
              label="Altura (m)"
              editable={isEdit}
              display={
                <Typography fontWeight={800}>
                  {values.height ? `${values.height} m` : "—"}
                </Typography>
              }
            >
              <FormInput
                label="Altura (m)"
                type="number"
                value={values.height}
                onChange={setText("height")}
                slotProps={{ htmlInput: { min: 0, step: "0.1" } }}
              />
            </EditableField>

            <EditableField
              label="Peso (kg)"
              editable={isEdit}
              display={
                <Typography fontWeight={800}>
                  {values.weight ? `${values.weight} kg` : "—"}
                </Typography>
              }
            >
              <FormInput
                label="Peso (kg)"
                type="number"
                value={values.weight}
                onChange={setText("weight")}
                slotProps={{ htmlInput: { min: 0, step: "0.1" } }}
              />
            </EditableField>
          </Box>

          <Divider />

          <EditableField
            label="Descrição"
            editable={isEdit}
            display={
              <Typography
                color={values.description ? "text.primary" : "text.secondary"}
              >
                {values.description || "Nenhuma descrição informada."}
              </Typography>
            }
          >
            <FormInput
              label="Descrição"
              placeholder="Conte a história da criatura"
              value={values.description}
              onChange={setText("description")}
              multiline
              minRows={3}
            />
          </EditableField>
        </SurfaceCard>
      </Box>

      {/* Atributos */}
      <SurfaceCard sx={{ p: { xs: 3, sm: 4 } }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1,
            mb: 2.5,
          }}
        >
          <Typography variant="h5" fontWeight={800}>
            Atributos
          </Typography>
          <Typography
            variant="body2"
            fontWeight={700}
            color={remaining < 0 ? "error.main" : "text.secondary"}
          >
            Pontos restantes: {remaining} / {MAX_TOTAL_POINTS}
          </Typography>
        </Box>

        <Stack spacing={2}>
          {STAT_CONFIG.map(({ key, label, color }) => (
            <EditableField
              key={key}
              editable={isEdit}
              display={
                <StatBar
                  label={label}
                  value={values[key]}
                  max={BAR_MAX}
                  color={color}
                  height={10}
                />
              }
            >
              <StatLineInput
                label={label}
                color={color}
                value={values[key]}
                min={STAT_MIN}
                max={STAT_MAX}
                remainingPoints={remaining}
                onChange={setStat(key)}
              />
            </EditableField>
          ))}
        </Stack>
      </SurfaceCard>

      <ConfirmDialog
        open={confirmOpen}
        title="Salvar alterações?"
        description="Os dados atuais do monstro serão substituídos pelas suas alterações."
        confirmLabel="Salvar"
        loading={saving}
        onConfirm={submit}
        onClose={() => setConfirmOpen(false)}
      />
    </Box>
  );
}