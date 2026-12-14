import React, { useState, useRef } from "react";
import { UploadCloud, X, Loader2, Image as ImageIcon } from "lucide-react";
import { uploadImage, validateImageFile } from "@/services/storageService";
import { useToast } from "@/components/common/Toast";
import { assetUrl } from "@/lib/assetUrl";

const ImageUploader = ({
  value,
  onChange,
  folder = "portfolio",
  label = "Upload Gambar",
  aspectRatio = "aspect-video",
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);
  const { addToast } = useToast();

  const handleFile = async (file) => {
    if (!file) return;
    try {
      validateImageFile(file);
      setUploading(true);

      const path = await uploadImage(file, folder);
      onChange(path, { uploaded: true });
      addToast("Gambar dikompres ke WebP dan diunggah. Klik simpan untuk menerapkan.", "success");
    } catch (err) {
      console.error("[ImageUploader] Error:", err);
      addToast(err.message || "Gagal mengunggah gambar", "error");
    } finally {
      setUploading(false);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    onChange("");
  };

  return (
    <div className="w-full space-y-2">
      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
        {label}
      </label>

      <div
        onClick={() => !uploading && fileInputRef.current?.click()}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative w-full ${aspectRatio} rounded-2xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center p-4 cursor-pointer overflow-hidden group ${
          isDragging
            ? "border-violet-500 bg-violet-500/10 scale-[1.01]"
            : "border-slate-700 hover:border-violet-500/60 bg-slate-900/60 hover:bg-slate-900/90"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png, image/jpeg, image/webp, image/svg+xml"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.dataTransfer?.files?.[0] || e.target.files[0])}
          disabled={uploading}
        />

        {value ? (
          <div className="relative w-full h-full">
            <img
              src={assetUrl(value)}
              alt="Preview"
              className="w-full h-full object-cover rounded-xl"
            />
            <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
              <span className="text-xs font-semibold text-white bg-slate-800/90 px-3 py-1.5 rounded-lg border border-slate-700">
                Klik untuk mengganti
              </span>
              <button
                type="button"
                onClick={handleRemove}
                className="p-1.5 bg-rose-500/80 hover:bg-rose-600 text-white rounded-lg transition-colors"
                title="Hapus gambar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center text-center p-4">
            {uploading ? (
              <>
                <Loader2 className="w-10 h-10 text-violet-500 animate-spin mb-3" />
                <p className="text-sm font-medium text-slate-300">
                  Mengompres & mengunggah...
                </p>
              </>
            ) : (
              <>
                <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-violet-400 mb-3 group-hover:scale-110 group-hover:bg-violet-500/20 group-hover:border-violet-500/40 transition-all">
                  <UploadCloud className="w-6 h-6" />
                </div>
                <p className="text-sm font-semibold text-slate-200">
                  Tarik & lepas gambar, atau{" "}
                  <span className="text-violet-400 underline">pilih file</span>
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  PNG, JPG, WEBP, SVG — otomatis dikompres ke WebP
                </p>
              </>
            )}
          </div>
        )}
      </div>

      {/* Manual URL Input fallback */}
      <div className="flex items-center gap-2 pt-1">
        <span className="text-xs text-slate-500">Atau masukkan URL:</span>
        <input
          type="text"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://..."
          className="flex-1 bg-slate-900 border border-slate-800 focus:border-violet-500 rounded-lg px-2.5 py-1 text-xs text-slate-300 focus:outline-none transition-colors"
        />
      </div>
    </div>
  );
};

export default ImageUploader;

