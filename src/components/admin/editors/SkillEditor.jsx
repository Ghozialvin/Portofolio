import React, { useState } from "react";
import { Plus, Edit2, Trash2, Check, X, Loader2, Wrench, Sparkles } from "lucide-react";
import { upsertSkill, deleteSkill } from "@/services/contentService";
import { useToast } from "@/components/common/Toast";
import { skillIconUrl } from "@/lib/skillIcon";

const initialForm = {
  id: null,
  name: "",
  category: "Programming",
  icon_slug: "python",
  brand_color: "#8B5CF6",
  sort_order: 0,
  is_active: true,
};

const popularCategories = [
  "Programming",
  "Data Science",
  "Database",
  "Cloud",
  "Frontend",
  "Backend",
  "BI & Analytics",
  "Big Data",
  "Tools",
  "Productivity",
];

const SkillEditor = ({ skills, onRefresh }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const { addToast } = useToast();

  const handleOpenCreate = () => {
    setFormData({
      ...initialForm,
      sort_order: skills.length + 1,
    });
    setIsEditing(true);
  };

  const handleOpenEdit = (skill) => {
    setFormData(skill);
    setIsEditing(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      addToast("Nama skill wajib diisi", "error");
      return;
    }
    if (!formData.icon_slug.trim()) {
      addToast("Slug icon SimpleIcons wajib diisi", "error");
      return;
    }

    try {
      setSaving(true);
      await upsertSkill(formData);
      addToast(
        formData.id ? "Skill berhasil diperbarui!" : "Skill baru ditambahkan!",
        "success"
      );
      setIsEditing(false);
      onRefresh();
    } catch (err) {
      console.error(err);
      addToast(err.message || "Gagal menyimpan skill", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (skill) => {
    if (!window.confirm(`Hapus skill "${skill.name}"?`)) return;
    try {
      setDeletingId(skill.id);
      await deleteSkill(skill.id);
      addToast("Skill berhasil dihapus", "success");
      onRefresh();
    } catch (err) {
      console.error(err);
      addToast("Gagal menghapus skill", "error");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/60 border border-slate-800 p-4 rounded-2xl">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Wrench className="w-5 h-5 text-violet-400" />
            <span>Manajemen Skills & Tools</span>
            <span className="text-xs bg-violet-500/20 text-violet-300 font-semibold px-2.5 py-0.5 rounded-full border border-violet-500/30">
              {skills.length} Tools
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Daftar teknologi yang tampil di marquee banner dan badge keahlian.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenCreate}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-violet-600/20 transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Skill</span>
        </button>
      </div>

      {/* Grid Skills */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {skills.map((skill) => (
          <div
            key={skill.id}
            className="group bg-slate-900 border border-slate-800 hover:border-violet-500/40 rounded-2xl p-4 flex flex-col justify-between transition-all duration-300 hover:shadow-xl relative overflow-hidden"
          >
            <div
              className="absolute top-0 right-0 w-16 h-16 rounded-bl-full opacity-10 pointer-events-none transition-opacity group-hover:opacity-25"
              style={{ backgroundColor: skill.brand_color || "#8B5CF6" }}
            />

            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center p-1.5 bg-white">
                  <img
                    src={skillIconUrl(skill.icon_slug, skill.brand_color)}
                    alt={skill.name}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                </div>
                <span className="text-[10px] font-bold text-slate-500">
                  #{skill.sort_order}
                </span>
              </div>

              <h4 className="text-xs font-bold text-white mb-0.5">{skill.name}</h4>
              <p className="text-[10px] text-slate-400">{skill.category}</p>
            </div>

            <div className="flex items-center justify-end gap-1.5 pt-3 border-t border-slate-800/80 mt-3">
              <button
                type="button"
                onClick={() => handleOpenEdit(skill)}
                className="p-1.5 text-violet-400 hover:bg-violet-500/20 rounded-lg transition-colors"
                title="Edit"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(skill)}
                disabled={deletingId === skill.id}
                className="p-1.5 text-rose-400 hover:bg-rose-500/20 rounded-lg transition-colors disabled:opacity-50"
                title="Hapus"
              >
                {deletingId === skill.id ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Trash2 className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal / Form Drawer */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl my-8">
            <button
              onClick={() => setIsEditing(false)}
              className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white bg-slate-800 rounded-full transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-bold text-white mb-1">
              {formData.id ? "Edit Tool / Skill" : "Tambah Skill Baru"}
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              Logo diambil dari Iconify (logo resmi berwarna), misal: <code>logos:python</code>, <code>logos:postgresql</code>, <code>logos:react</code>.
            </p>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Nama Skill / Tool *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="misal: Python, PostgreSQL, AWS"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-4 py-2 text-sm text-white focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Kategori
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-3 py-2 text-sm text-white focus:outline-none transition-colors"
                >
                  {popularCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Icon ID (Iconify) *
                </label>
                <input
                  type="text"
                  required
                  value={formData.icon_slug}
                  onChange={(e) =>
                    setFormData({ ...formData, icon_slug: e.target.value.toLowerCase() })
                  }
                  placeholder="misal: logos:python, logos:docker-icon"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-4 py-2 text-sm text-white focus:outline-none transition-colors"
                />
                <span className="text-[10px] text-slate-500 mt-1 block">
                  Cari logo di <a href="https://icones.js.org/collection/logos" target="_blank" rel="noreferrer" className="text-violet-400 underline">icones.js.org</a> (koleksi <code>logos</code> atau <code>devicon</code>), lalu salin ID-nya. Format lama tanpa &quot;:&quot; tetap memakai Simple Icons.
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 items-center">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Warna Brand (Hex)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={formData.brand_color || "#8B5CF6"}
                      onChange={(e) =>
                        setFormData({ ...formData, brand_color: e.target.value })
                      }
                      className="w-9 h-9 rounded-lg bg-transparent border-0 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={formData.brand_color || "#8B5CF6"}
                      onChange={(e) =>
                        setFormData({ ...formData, brand_color: e.target.value })
                      }
                      className="w-24 bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-lg px-2.5 py-1 text-xs text-white uppercase focus:outline-none"
                    />
                  </div>
                </div>

                {/* Icon Preview */}
                <div className="text-center bg-slate-950 p-2 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block mb-1">Preview Icon:</span>
                  <div className="w-10 h-10 mx-auto flex items-center justify-center rounded-lg bg-white p-1.5">
                    <img
                      key={formData.icon_slug}
                      src={skillIconUrl(formData.icon_slug, formData.brand_color)}
                      alt=""
                      className="w-6 h-6 object-contain"
                      onError={(e) => (e.target.style.opacity = "0.2")}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-800">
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
                  <span>Simpan Skill</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillEditor;

