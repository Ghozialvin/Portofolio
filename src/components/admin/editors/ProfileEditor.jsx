import React, { useState, useEffect } from "react";
import { Check, Loader2, Sparkles, Plus, Trash2, User } from "lucide-react";
import ImageUploader from "@/components/admin/ImageUploader";
import DocumentUploader from "@/components/admin/DocumentUploader";
import { updateProfile, upsertFocusArea, deleteFocusArea } from "@/services/contentService";
import { useToast } from "@/components/common/Toast";
import { useStorageDraft } from "@/hooks/useStorageDraft";

const ProfileEditor = ({ profile, focusAreas, onRefresh }) => {
  const [formData, setFormData] = useState(profile || {});
  const [focusList, setFocusList] = useState(focusAreas || []);
  const [saving, setSaving] = useState(false);
  const { addToast } = useToast();
  const draft = useStorageDraft();
  const fileFields = ["hero_image_url", "about_image_url", "cv_url"];

  useEffect(() => {
    if (profile) setFormData(profile);
    if (focusAreas) setFocusList(focusAreas);
  }, [profile, focusAreas]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      await updateProfile(formData);
      // Files replaced or cleared in this save are removed from Storage
      await draft.commit(
        fileFields.map((f) => formData[f]),
        fileFields.map((f) => profile?.[f])
      );
      addToast("Profil berhasil diperbarui!", "success");
      onRefresh();
    } catch (err) {
      console.error(err);
      addToast(err.message || "Gagal memperbarui profil", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleFocusChange = (index, field, value) => {
    const updated = [...focusList];
    updated[index] = { ...updated[index], [field]: value };
    setFocusList(updated);
  };

  const handleAddFocus = () => {
    setFocusList([
      ...focusList,
      {
        domain: "Domain Baru",
        skills_summary: "Keahlian & Tools",
        sort_order: focusList.length + 1,
      },
    ]);
  };

  const handleSaveFocusItem = async (item) => {
    try {
      await upsertFocusArea(item);
      addToast("Focus summary card berhasil disimpan!", "success");
      onRefresh();
    } catch {
      addToast("Gagal menyimpan summary card", "error");
    }
  };

  const handleDeleteFocus = async (id, index) => {
    try {
      if (id) await deleteFocusArea(id);
      setFocusList(focusList.filter((_, i) => i !== index));
      addToast("Summary card dihapus", "success");
      onRefresh();
    } catch {
      addToast("Gagal menghapus summary card", "error");
    }
  };

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Top Header */}
      <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-2xl">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <User className="w-5 h-5 text-violet-400" />
          <span>Pengaturan Profil & Bio Personal</span>
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Ubah nama, headline, narasi hero & about, link sosial media, dan foto profil.
        </p>
      </div>

      <form onSubmit={handleSaveProfile} className="space-y-6">
        {/* Basic Info */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider text-violet-400">
            1. Informasi Identitas
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Nama Lengkap *
              </label>
              <input
                type="text"
                required
                value={formData.full_name || ""}
                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Headline / Title *
              </label>
              <input
                type="text"
                required
                value={formData.headline || ""}
                onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Bio Intro (Hero Section) *
            </label>
            <textarea
              rows={3}
              required
              value={formData.bio_intro || ""}
              onChange={(e) => setFormData({ ...formData, bio_intro: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none transition-colors resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Bio About Me (Mendalam) *
            </label>
            <textarea
              rows={4}
              required
              value={formData.bio_about || ""}
              onChange={(e) => setFormData({ ...formData, bio_about: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none transition-colors resize-none"
            />
          </div>

          <div className="pt-2">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.is_available_for_hire ?? true}
                onChange={(e) =>
                  setFormData({ ...formData, is_available_for_hire: e.target.checked })
                }
                className="w-4 h-4 rounded text-emerald-500 bg-slate-950 border-slate-800 focus:ring-emerald-500"
              />
              <span className="text-xs font-semibold text-emerald-400">
                Tandai sebagai "Available for Opportunities / Freelance" (Badge Aktif)
              </span>
            </label>
          </div>
        </div>

        {/* Photos */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider text-violet-400">
            2. Foto & Visual
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ImageUploader
              value={formData.hero_image_url || ""}
              onChange={(url, meta) => {
                if (meta?.uploaded) draft.track(url);
                setFormData((prev) => ({ ...prev, hero_image_url: url }));
              }}
              folder="profile"
              label="Foto Hero Banner (Utama)"
              aspectRatio="aspect-[4/5]"
            />

            <ImageUploader
              value={formData.about_image_url || ""}
              onChange={(url, meta) => {
                if (meta?.uploaded) draft.track(url);
                setFormData((prev) => ({ ...prev, about_image_url: url }));
              }}
              folder="profile"
              label="Foto Section About Me"
              aspectRatio="aspect-[4/5]"
            />
          </div>

          <DocumentUploader
            value={formData.cv_url || ""}
            onChange={(path, meta) => {
              if (meta?.uploaded) draft.track(path);
              setFormData((prev) => ({ ...prev, cv_url: path }));
            }}
            folder="documents"
            label="CV / Resume (PDF) — dipakai tombol Download CV"
          />
        </div>

        {/* Links & Socials */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider text-violet-400">
            3. Tautan & Kontak
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Alamat Email Kontak *
              </label>
              <input
                type="email"
                required
                value={formData.email || ""}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                URL GitHub
              </label>
              <input
                type="url"
                value={formData.github_url || ""}
                onChange={(e) => setFormData({ ...formData, github_url: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                URL LinkedIn
              </label>
              <input
                type="url"
                value={formData.linkedin_url || ""}
                onChange={(e) => setFormData({ ...formData, linkedin_url: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                URL Instagram
              </label>
              <input
                type="url"
                value={formData.instagram_url || ""}
                onChange={(e) => setFormData({ ...formData, instagram_url: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Submit Profile */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl text-sm font-semibold shadow-lg shadow-violet-600/30 transition-all active:scale-95 disabled:opacity-50"
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Menyimpan ke Supabase...</span>
              </>
            ) : (
              <>
                <Check className="w-4 h-4" />
                <span>Simpan Seluruh Profil</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Focus Area Summary Cards Editor */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider text-violet-400">
              4. Hero Focus Cards (3 Summary Badges)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Card kecil di bawah bio hero (misal: Data Science, Data Analyst, Data Engineering).
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddFocus}
            className="flex items-center gap-1.5 text-xs font-semibold text-violet-300 bg-violet-500/10 hover:bg-violet-500/20 border border-violet-500/30 px-3 py-1.5 rounded-lg transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Tambah Card</span>
          </button>
        </div>

        <div className="space-y-3">
          {focusList.map((item, index) => (
            <div
              key={item.id || index}
              className="flex flex-wrap sm:flex-nowrap items-center gap-3 p-3 bg-slate-950 border border-slate-800 rounded-xl"
            >
              <span className="text-xs font-bold text-slate-500 w-6">#{index + 1}</span>
              <input
                type="text"
                placeholder="Domain (misal: Data Science)"
                value={item.domain || ""}
                onChange={(e) => handleFocusChange(index, "domain", e.target.value)}
                className="w-full sm:w-1/3 bg-slate-900 border border-slate-800 focus:border-violet-500 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none"
              />
              <input
                type="text"
                placeholder="Summary Skills (misal: Machine Learning & Deep Learning)"
                value={item.skills_summary || ""}
                onChange={(e) => handleFocusChange(index, "skills_summary", e.target.value)}
                className="flex-1 bg-slate-900 border border-slate-800 focus:border-violet-500 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none"
              />
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => handleSaveFocusItem(item)}
                  className="p-1.5 text-emerald-400 hover:bg-emerald-500/20 rounded-lg transition-colors"
                  title="Simpan item ini"
                >
                  <Check className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteFocus(item.id, index)}
                  className="p-1.5 text-rose-400 hover:bg-rose-500/20 rounded-lg transition-colors"
                  title="Hapus"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileEditor;
