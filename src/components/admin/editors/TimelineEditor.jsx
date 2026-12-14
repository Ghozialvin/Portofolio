import React, { useState } from "react";
import { Plus, Edit2, Trash2, Check, X, Loader2, GraduationCap, Briefcase, Users, Code, BadgeCheck, Laptop } from "lucide-react";
import { upsertEducationTimeline, deleteEducationTimeline } from "@/services/contentService";
import { useToast } from "@/components/common/Toast";
import { TIMELINE_CATEGORIES, descriptionPoints, timelineGroup } from "@/lib/timeline";

const groupName = (category) => (timelineGroup(category) === "education" ? "Education" : "Experience");

const initialForm = {
  id: null,
  category: "education",
  title: "",
  institution: "",
  location: "",
  period: "",
  description: "",
  icon_type: "academic",
  sort_order: 0,
};

const TimelineEditor = ({ timeline, onRefresh }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const { addToast } = useToast();

  const handleOpenCreate = () => {
    setFormData({
      ...initialForm,
      sort_order: timeline.length + 1,
    });
    setIsEditing(true);
  };

  const handleOpenEdit = (item) => {
    setFormData(item);
    setIsEditing(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      addToast("Judul pengalaman wajib diisi", "error");
      return;
    }
    if (!formData.period.trim()) {
      addToast("Periode waktu wajib diisi", "error");
      return;
    }

    try {
      setSaving(true);
      await upsertEducationTimeline(formData);
      addToast(
        formData.id ? "Pengalaman berhasil diperbarui!" : "Pengalaman baru ditambahkan!",
        "success"
      );
      setIsEditing(false);
      onRefresh();
    } catch (err) {
      console.error(err);
      addToast(err.message || "Gagal menyimpan data", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Hapus pengalaman "${item.title}"?`)) return;
    try {
      setDeletingId(item.id);
      await deleteEducationTimeline(item.id);
      addToast("Pengalaman berhasil dihapus", "success");
      onRefresh();
    } catch (err) {
      console.error(err);
      addToast("Gagal menghapus item", "error");
    } finally {
      setDeletingId(null);
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case "education":
        return <GraduationCap className="w-4 h-4 text-violet-400" />;
      case "work":
        return <Briefcase className="w-4 h-4 text-rose-400" />;
      case "internship":
        return <BadgeCheck className="w-4 h-4 text-cyan-400" />;
      case "freelance":
        return <Laptop className="w-4 h-4 text-fuchsia-400" />;
      case "assistant":
        return <Briefcase className="w-4 h-4 text-emerald-400" />;
      case "project":
        return <Code className="w-4 h-4 text-sky-400" />;
      case "organization":
        return <Users className="w-4 h-4 text-amber-400" />;
      default:
        return <GraduationCap className="w-4 h-4 text-violet-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/60 border border-slate-800 p-4 rounded-2xl">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-violet-400" />
            <span>Manajemen Edukasi & Pengalaman</span>
            <span className="text-xs bg-violet-500/20 text-violet-300 font-semibold px-2.5 py-0.5 rounded-full border border-violet-500/30">
              {timeline.length} Milestone
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Kelola pengalaman kerja, magang, freelance, rekam jejak akademik, asisten lab, riset, dan organisasi.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenCreate}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-violet-600/20 transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Milestone</span>
        </button>
      </div>

      {/* Timeline List */}
      <div className="space-y-4">
        {timeline.map((item) => (
          <div
            key={item.id}
            className="group bg-slate-900 border border-slate-800 hover:border-violet-500/40 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all duration-300 hover:shadow-xl"
          >
            <div className="flex items-start gap-4 flex-1">
              <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0 mt-1">
                {getCategoryIcon(item.category)}
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded border border-violet-500/20">
                    {item.category}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                    Section {groupName(item.category)}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">{item.period}</span>
                </div>

                <h3 className="text-sm font-bold text-white">{item.title}</h3>
                {(item.institution || item.location) && (
                  <p className="text-xs font-semibold text-slate-300">
                    {[item.institution, item.location].filter(Boolean).join(" • ")}
                  </p>
                )}
                <ul className="pt-1 max-w-3xl space-y-1">
                  {descriptionPoints(item.description).map((point, i) => (
                    <li key={i} className="flex gap-2 text-xs text-slate-400 leading-relaxed">
                      <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-violet-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 self-end md:self-center shrink-0">
              <button
                type="button"
                onClick={() => handleOpenEdit(item)}
                className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-violet-300 bg-violet-500/10 hover:bg-violet-500/20 border border-violet-500/30 rounded-lg transition-colors"
              >
                <Edit2 className="w-3 h-3" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => handleDelete(item)}
                disabled={deletingId === item.id}
                className="p-1.5 text-rose-400 hover:bg-rose-500/20 rounded-lg transition-colors disabled:opacity-50"
                title="Hapus"
              >
                {deletingId === item.id ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Trash2 className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal / Form Drawer */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl my-8">
            <button
              onClick={() => setIsEditing(false)}
              className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white bg-slate-800 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold text-white mb-1">
              {formData.id ? "Edit Pengalaman / Edukasi" : "Tambah Milestone Baru"}
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              Rincikan posisi, institusi, dan dampak teknis yang Anda torehkan.
            </p>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Kategori Pengalaman
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-3 py-2 text-sm text-white focus:outline-none transition-colors"
                >
                  <optgroup label="Tampil di section Experience">
                    {TIMELINE_CATEGORIES.filter((c) => c.group === "experience").map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.adminLabel}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Tampil di section Education">
                    {TIMELINE_CATEGORIES.filter((c) => c.group === "education").map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.adminLabel}
                      </option>
                    ))}
                  </optgroup>
                </select>
                <span className="text-[10px] text-slate-500 mt-1 block">
                  Urutan di website otomatis dari yang terbaru berdasarkan periode (misal: &quot;2024 - Present&quot;).
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Judul Posisi / Gelar *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="misal: Bachelor of Data Science (S.Si)"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-4 py-2 text-sm text-white focus:outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Institusi / Perusahaan
                  </label>
                  <input
                    type="text"
                    value={formData.institution || ""}
                    onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                    placeholder="Institut Teknologi Sumatera (ITERA)"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-4 py-2 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Lokasi
                  </label>
                  <input
                    type="text"
                    value={formData.location || ""}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="Bandar Lampung"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-4 py-2 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Periode Waktu *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.period}
                    onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                    placeholder="Jun 2024 - Jul 2024, Sept 2026 - Present, atau 2021 - 2025"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-4 py-2 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Uraian Deskripsi *
                </label>
                <textarea
                  rows={6}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder={"Satu baris = satu poin, misal:\nMenganalisis performa program promosi mingguan...\nMembangun dashboard monitoring..."}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-4 py-2 text-sm text-white focus:outline-none transition-colors resize-y"
                />
                <span className="text-[10px] text-slate-500 mt-1 block">
                  Tekan Enter untuk poin baru. Setiap baris tampil sebagai satu bullet di website.
                </span>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-1.5 px-5 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-violet-600/30 transition-all active:scale-95 disabled:opacity-50"
                >
                  {saving ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Check className="w-4 h-4" />
                  )}
                  <span>Simpan Milestone</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimelineEditor;

