import { supabase } from "./client";

const BUCKET_NAME = "memory-lane-images";

export async function uploadImage(file: File, folder: string): Promise<string> {
  const fileExt = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const uniqueId = `${Date.now()}-${Math.random()
    .toString(36)
    .substring(2, 9)}`;
  const fileName = `${folder}/${uniqueId}.${fileExt}`;

  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(fileName, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    });

  if (error) {
    console.error("Upload error:", error);
    throw new Error(`Failed to upload image: ${error.message}`);
  }

  const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(fileName);

  return data.publicUrl;
}

export async function deleteImage(url: string): Promise<void> {
  // Extract path from URL
  const path = url.split(`${BUCKET_NAME}/`)[1];
  if (!path) return;

  const { error } = await supabase.storage.from(BUCKET_NAME).remove([path]);

  if (error) throw error;
}
