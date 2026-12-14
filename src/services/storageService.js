import { supabase, isSupabaseConfigured } from "@/lib/supabaseClient";
import { STORAGE_BUCKET, storagePathOf } from "@/lib/assetUrl";
import { compressToWebp } from "@/lib/imageCompression";

const MAX_FILE_SIZE_MB = 5; // limit for the file after compression (bucket limit)
const MAX_SOURCE_SIZE_MB = 20; // images are compressed in the browser first, so larger originals are fine
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/svg+xml"];
const DOCUMENT_TYPES = ["application/pdf"];

const validateFile = (file, allowedTypes, formatHint, maxSizeMb = MAX_FILE_SIZE_MB) => {
  if (!file) {
    throw new Error("No file selected.");
  }
  if (!allowedTypes.includes(file.type)) {
    throw new Error(`Format file tidak didukung (${file.type || "unknown"}). Gunakan ${formatHint}.`);
  }
  const maxBytes = maxSizeMb * 1024 * 1024;
  if (file.size > maxBytes) {
    throw new Error(
      `Ukuran file terlalu besar (${(file.size / (1024 * 1024)).toFixed(2)} MB). Maksimum ${maxSizeMb} MB.`
    );
  }
  return true;
};

export const validateImageFile = (file) =>
  validateFile(file, IMAGE_TYPES, "JPG, PNG, WEBP, atau SVG", MAX_SOURCE_SIZE_MB);
export const validateDocumentFile = (file) => validateFile(file, DOCUMENT_TYPES, "PDF");

/**
 * Uploads a file to Supabase Storage and returns its path inside the bucket
 * (e.g. "projects/1712345678_ab12cd.webp"). Render it with assetUrl().
 * The previous file is NOT removed here: editors remove replaced files only after the
 * database has been saved (see useStorageDraft), so the database never points to a missing file.
 * @param {File} file
 * @param {string} folder - Destination folder: 'projects', 'certificates', 'profile', 'documents'
 */
const uploadFile = async (file, folder) => {
  if (!isSupabaseConfigured) {
    // Without Supabase, return a temporary Object URL so the preview still works
    console.warn("[StorageService] Supabase not configured. Generating temporary Object URL.");
    return URL.createObjectURL(file);
  }

  const cleanFileName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
  const fileExt = cleanFileName.split(".").pop();
  const uniqueName = `${folder}/${Date.now()}_${Math.random().toString(36).substring(2, 8)}.${fileExt}`;

  const { data, error } = await supabase.storage.from(STORAGE_BUCKET).upload(uniqueName, file, {
    cacheControl: "3600",
    contentType: file.type,
    upsert: false,
  });

  if (error) {
    throw new Error(`Upload gagal: ${error.message}`);
  }

  return data.path;
};

/** Images are always converted to a compressed WebP before upload. */
export const uploadImage = async (file, folder = "uploads") => {
  validateImageFile(file);
  const webp = await compressToWebp(file);
  validateFile(webp, ["image/webp"], "WEBP");
  return uploadFile(webp, folder);
};

export const uploadDocument = async (file, folder = "documents") => {
  validateDocumentFile(file);
  return uploadFile(file, folder);
};

/** Removes several stored files at once; values outside the bucket are ignored. */
export const deleteStorageFiles = async (values) => {
  if (!isSupabaseConfigured) return;
  const paths = [...new Set((values || []).map(storagePathOf).filter(Boolean))];
  if (paths.length === 0) return;
  const { error } = await supabase.storage.from(STORAGE_BUCKET).remove(paths);
  if (error) console.warn("[StorageService] Error removing files:", error.message);
};

/**
 * Deletes a file from Supabase Storage given its stored value (bucket path or public URL).
 * Values that are not in the bucket are ignored.
 */
export const deleteStorageFile = async (value) => {
  if (!isSupabaseConfigured) return;
  const filePath = storagePathOf(value);
  if (!filePath) return;

  try {
    const { error } = await supabase.storage.from(STORAGE_BUCKET).remove([filePath]);
    if (error) {
      console.warn("[StorageService] Error removing file:", error.message);
    }
  } catch (err) {
    console.warn("[StorageService] deleteStorageFile exception:", err);
  }
};

// Kept for the existing editors
export const deleteStorageImage = deleteStorageFile;
