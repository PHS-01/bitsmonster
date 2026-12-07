import { createClient } from "./client";

const BUCKET = "monster-sprites";
export const MAX_IMAGE_SIZE = 2 * 1024 * 1024; // 2 MB
export const ACCEPTED_IMAGE_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
];

export function validateImage(file) {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    return "Formato inválido. Use PNG, JPG, WEBP ou GIF.";
  }
  if (file.size > MAX_IMAGE_SIZE) {
    return "A imagem deve ter no máximo 2 MB.";
  }
  return null;
}

export async function uploadMonsterImage(file) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Faça login para enviar imagens.");

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const filePath = `${user.id}/${Date.now()}-${safeName}`;

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(filePath, file, { upsert: true });
  if (error) throw error;

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(filePath);
  return data.publicUrl;
}

export async function removeMonsterImage(url) {
  if (!url) return;
  const marker = `/storage/v1/object/public/${BUCKET}/`;
  const idx = url.indexOf(marker);
  if (idx === -1) return; // URL externa antiga: não mexe

  const path = decodeURIComponent(url.slice(idx + marker.length));
  const supabase = createClient();
  await supabase.storage.from(BUCKET).remove([path]);
}