import React, { useRef, useState } from "react";
import { FileText, Loader2, UploadCloud, X } from "lucide-react";
import { uploadDocument } from "@/services/storageService";
import { useToast } from "@/components/common/Toast";
import { assetUrl } from "@/lib/assetUrl";

/* Upload a PDF (e.g. the CV) to Supabase Storage; stores the bucket path via onChange. */
const DocumentUploader = ({ value, onChange, folder = "documents", label = "Upload Dokumen (PDF)" }) => {
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);
  const { addToast } = useToast();

  const hasFile = Boolean(value && value !== "#!");
  const fileName = hasFile ? value.split("/").pop().split("?")[0] : "";

  const handleFile = async (file) => {
    if (!file) return;
    try {
      setUploading(true);
      const path = await uploadDocument(file, folder);
      onChange(path, { uploaded: true });
      addToast("Dokumen berhasil diunggah! Klik simpan untuk menerapkan.", "success");
    } catch (err) {
      console.error("[DocumentUploader] Error:", err);
      addToast(err.message || "Gagal mengunggah dokumen", "error");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <div className="w-full space-y-2">
      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">{label}</label>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-violet-400">
          <FileText className="h-5 w-5" />
        </div>

        <div className="min-w-0 flex-1">
          {hasFile ? (
            <a
              href={assetUrl(value)}
              target="_blank"
              rel="noopener noreferrer"
              className="block truncate text-sm font-semibold text-violet-300 hover:underline"
            >
              {fileName}
            </a>
          ) : (
            <p className="text-sm font-semibold text-slate-400">Belum ada file</p>
          )}
          <p className="text-xs text-slate-500">PDF, maksimal 5MB</p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
          disabled={uploading}
        />

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-500 disabled:opacity-60"
        >
          {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <UploadCloud className="h-4 w-4" />}
          {uploading ? "Mengunggah..." : hasFile ? "Ganti File" : "Pilih File"}
        </button>

        {hasFile && !uploading && (
          <button
            type="button"
            onClick={() => onChange("")}
            title="Lepas file"
            className="rounded-xl bg-rose-500/80 p-2 text-white transition-colors hover:bg-rose-600"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default DocumentUploader;
