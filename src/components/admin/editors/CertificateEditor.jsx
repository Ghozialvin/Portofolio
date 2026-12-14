import React, { useRef, useState } from "react";
import { Plus, Edit2, Trash2, ExternalLink, Check, Sparkles, X, Loader2 } from "lucide-react";
import ImageUploader from "@/components/admin/ImageUploader";
import { CertificateLivePreview } from "@/components/admin/LivePreviewPane";
import { upsertCertificate, deleteCertificate } from "@/services/contentService";
import { deleteStorageImage } from "@/services/storageService";
import { useToast } from "@/components/common/Toast";
import { assetUrl } from "@/lib/assetUrl";
import { useStorageDraft } from "@/hooks/useStorageDraft";

const initialForm = {
  id: null,
  title: "",
  issuer: "Dicoding / Microsoft / ITERA",
  issue_date: "",
  image_url: "",
  credential_url: "#!",
  category: "Certification",
  sort_order: 0,
};

const CertificateEditor = ({ certificates, onRefresh }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const { addToast } = useToast();
  const draft = useStorageDraft();
  const originalImage = useRef(null); // image stored in the database when the form was opened

  const handleCancel = () => {
    draft.discard();
    setIsEditing(false);
  };

  const handleOpenCreate = () => {
    originalImage.current = null;
    setFormData({
      ...initialForm,
      sort_order: certificates.length + 1,
    });
    setIsEditing(true);
  };

  const handleOpenEdit = (cert) => {
    originalImage.current = cert.image_url || null;
    setFormData(cert);
    setIsEditing(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      addToast("Judul sertifikat wajib diisi", "error");
      return;
    }
    if (!formData.image_url) {
      addToast("Gambar sertifikat wajib diunggah", "error");
      return;
    }

    try {
      setSaving(true);
      await upsertCertificate(formData);
      await draft.commit([formData.image_url], [originalImage.current]);
      addToast(
        formData.id ? "Sertifikat berhasil diperbarui!" : "Sertifikat baru ditambahkan!",
        "success"
      );
      setIsEditing(false);
      onRefresh();
    } catch (err) {
      console.error(err);
      addToast(err.message || "Gagal menyimpan sertifikat", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (cert) => {
    if (!window.confirm(`Hapus sertifikat "${cert.title}"?`)) return;
    try {
      setDeletingId(cert.id);
      await deleteCertificate(cert.id);
      if (cert.image_url) {
        await deleteStorageImage(cert.image_url);
      }
      addToast("Sertifikat berhasil dihapus", "success");
      onRefresh();
    } catch (err) {
      console.error(err);
      addToast(err.message || "Gagal menghapus sertifikat", "error");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top action bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/60 border border-slate-800 p-4 rounded-2xl">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span>Manajemen Sertifikasi & Lisensi</span>
            <span className="text-xs bg-emerald-500/20 text-emerald-300 font-semibold px-2.5 py-0.5 rounded-full border border-emerald-500/30">
              {certificates.length} Sertifikat
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Kelola arsip sertifikat kompetensi, kredensial Microsoft/Dicoding/Kominfo, dan asisten laboratorium.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenCreate}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-emerald-600/20 transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Sertifikat</span>
        </button>
      </div>

      {/* Grid Certificates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {certificates.map((cert) => (
          <div
            key={cert.id}
            className="group bg-slate-900 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-3.5 flex flex-col justify-between transition-all duration-300 hover:shadow-xl"
          >
            <div>
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-800 mb-3 border border-slate-700/50">
                <img
                  src={assetUrl(cert.image_url)}
                  alt={cert.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-2 right-2 bg-slate-950/85 backdrop-blur-md text-[10px] font-semibold text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  {cert.category}
                </span>
              </div>

              <p className="text-[11px] text-emerald-400 font-semibold mb-0.5">{cert.issuer}</p>
              <h4 className="text-xs font-bold text-white mb-1 line-clamp-2">{cert.title}</h4>
              <p className="text-[11px] text-slate-500">{cert.issue_date}</p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 mt-3">
              {cert.credential_url && cert.credential_url !== "#!" ? (
                <a
                  href={cert.credential_url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-400 hover:text-emerald-400 p-1"
                  title="Lihat Kredensial"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span />
              )}

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleOpenEdit(cert)}
                  className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 rounded-lg transition-colors"
                >
                  <Edit2 className="w-3 h-3" />
                  <span>Edit</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(cert)}
                  disabled={deletingId === cert.id}
                  className="p-1 text-rose-400 hover:text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 rounded-lg transition-colors disabled:opacity-50"
                  title="Hapus"
                >
                  {deletingId === cert.id ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Trash2 className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal / Form Drawer */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl my-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={handleCancel}
              className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white bg-slate-800 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold text-white mb-1">
              {formData.id ? "Edit Sertifikat" : "Tambah Sertifikat Baru"}
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              Unggah file sertifikat Anda dan atur informasi penyelenggara / tanggal perolehan.
            </p>

            <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-7 space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Judul Sertifikasi / Posisi Lab *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="misal: Azure AI Fundamentals (AI-900)"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                      Penyelenggara / Issuer *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.issuer}
                      onChange={(e) => setFormData({ ...formData, issuer: e.target.value })}
                      placeholder="Microsoft / Dicoding / ITERA"
                      className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-4 py-2 text-sm text-white focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                      Kategori
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-3 py-2 text-sm text-white focus:outline-none transition-colors"
                    >
                      <option value="Certification">Certification</option>
                      <option value="Lab Assistant">Lab Assistant</option>
                      <option value="Workshop">Workshop</option>
                      <option value="Award">Award</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Tanggal / Periode Perolehan *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.issue_date}
                    onChange={(e) => setFormData({ ...formData, issue_date: e.target.value })}
                    placeholder="misal: 02 June, 2025 atau 2024 / 2025"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-4 py-2 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>

                <ImageUploader
                  value={formData.image_url}
                  onChange={(url, meta) => {
                    if (meta?.uploaded) draft.track(url);
                    setFormData((prev) => ({ ...prev, image_url: url }));
                  }}
                  folder="certificates"
                  label="Gambar Sertifikat *"
                  aspectRatio="aspect-[4/3]"
                />

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    URL Verifikasi Kredensial
                  </label>
                  <input
                    type="text"
                    value={formData.credential_url || ""}
                    onChange={(e) => setFormData({ ...formData, credential_url: e.target.value })}
                    placeholder="https://..."
                    className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-4 py-2 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Live Preview */}
              <div className="md:col-span-5 flex flex-col justify-between">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Live Preview</span>
                  </label>
                  <CertificateLivePreview data={formData} />
                </div>

                <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-800 mt-6">
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-emerald-600/30 transition-all active:scale-95 disabled:opacity-50"
                  >
                    {saving ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Menyimpan...</span>
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Simpan Sertifikat</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CertificateEditor;

