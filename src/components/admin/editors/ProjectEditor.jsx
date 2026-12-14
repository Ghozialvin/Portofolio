import React, { useRef, useState } from "react";
import {
  Plus,
  Edit2,
  Trash2,
  ExternalLink,
  Check,
  Sparkles,
  ArrowUpDown,
  X,
  Loader2,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import ImageUploader from "@/components/admin/ImageUploader";
import { ProjectLivePreview } from "@/components/admin/LivePreviewPane";
import ReorderList from "@/components/admin/ReorderList";
import {
  upsertProject,
  deleteProject,
  reorderProjects,
} from "@/services/contentService";
import { deleteStorageImage } from "@/services/storageService";
import { useToast } from "@/components/common/Toast";
import { assetUrl } from "@/lib/assetUrl";
import { useStorageDraft } from "@/hooks/useStorageDraft";

const initialForm = {
  id: null,
  title: "",
  category: "Deep Learning & Computer Vision",
  description: "",
  image_url: "",
  project_url: "",
  github_url: "",
  tags: [],
  is_featured: true,
  is_client_work: false,
  client_name: "",
  sort_order: 0,
};

const ProjectEditor = ({ projects, onRefresh }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isReordering, setIsReordering] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [tagInput, setTagInput] = useState("");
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
      sort_order: projects.length + 1,
    });
    setTagInput("");
    setIsEditing(true);
  };

  const handleOpenEdit = (project) => {
    originalImage.current = project.image_url || null;
    setFormData({
      ...project,
      tags: project.tags || [],
    });
    setTagInput((project.tags || []).join(", "));
    setIsEditing(true);
  };

  const handleTagChange = (e) => {
    const val = e.target.value;
    setTagInput(val);
    const parsed = val
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    setFormData((prev) => ({ ...prev, tags: parsed }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      addToast("Judul proyek wajib diisi", "error");
      return;
    }
    if (!formData.image_url) {
      addToast("Gambar proyek wajib diunggah", "error");
      return;
    }

    try {
      setSaving(true);
      await upsertProject(formData);
      await draft.commit([formData.image_url], [originalImage.current]);
      addToast(
        formData.id ? "Proyek berhasil diperbarui!" : "Proyek baru ditambahkan!",
        "success"
      );
      setIsEditing(false);
      onRefresh();
    } catch (err) {
      console.error(err);
      addToast(err.message || "Gagal menyimpan proyek", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (project) => {
    if (
      !window.confirm(
        `Apakah Anda yakin ingin menghapus proyek "${project.title}"?`
      )
    ) {
      return;
    }
    try {
      setDeletingId(project.id);
      await deleteProject(project.id);
      if (project.image_url) {
        await deleteStorageImage(project.image_url);
      }
      addToast("Proyek berhasil dihapus", "success");
      onRefresh();
    } catch (err) {
      console.error(err);
      addToast(err.message || "Gagal menghapus proyek", "error");
    } finally {
      setDeletingId(null);
    }
  };

  const handleSaveReorder = async (newOrderedList) => {
    try {
      await reorderProjects(newOrderedList);
      addToast("Urutan proyek berhasil diperbarui!", "success");
      onRefresh();
    } catch (err) {
      console.error(err);
      addToast("Gagal mengubah urutan proyek", "error");
    }
  };

  return (
    <div className="space-y-6">
      {/* Top action bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/60 border border-slate-800 p-4 rounded-2xl">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span>Manajemen Portofolio Proyek</span>
            <span className="text-xs bg-violet-500/20 text-violet-300 font-semibold px-2.5 py-0.5 rounded-full border border-violet-500/30">
              {projects.length} Proyek
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Kelola katalog karya, tags teknologi, tautan GitHub/Demo, dan urutan tampil.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsReordering(!isReordering)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
              isReordering
                ? "bg-violet-600 border-violet-500 text-white shadow-lg shadow-violet-600/30"
                : "bg-slate-800 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700"
            }`}
          >
            <ArrowUpDown className="w-4 h-4" />
            <span>{isReordering ? "Selesai Mengatur" : "Atur Urutan"}</span>
          </button>

          <button
            type="button"
            onClick={handleOpenCreate}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-violet-600/20 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Proyek</span>
          </button>
        </div>
      </div>

      {/* Reorder View */}
      {isReordering ? (
        <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6">
          <h3 className="text-sm font-semibold text-slate-200 mb-3">
            Klik tombol panah untuk memindahkan posisi urutan proyek:
          </h3>
          <ReorderList
            items={projects}
            onReorder={handleSaveReorder}
            renderItem={(item) => (
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={assetUrl(item.image_url)}
                    alt=""
                    className="w-12 h-8 rounded-lg object-cover bg-slate-800"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-white line-clamp-1">
                      {item.title}
                    </h4>
                    <span className="text-[10px] text-violet-400">
                      {item.category}
                    </span>
                  </div>
                </div>
              </div>
            )}
          />
        </div>
      ) : (
        /* Grid Project List */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-slate-900 border border-slate-800 hover:border-violet-500/40 rounded-2xl p-4 flex flex-col justify-between transition-all duration-300 hover:shadow-xl"
            >
              <div>
                <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-800 mb-3.5 border border-slate-700/50">
                  <img
                    src={assetUrl(project.image_url)}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2 left-2 bg-slate-950/85 backdrop-blur-md text-[10px] font-semibold text-violet-300 px-2 py-0.5 rounded-full border border-violet-500/20">
                    {project.category}
                  </span>
                  <span className="absolute top-2 right-2 bg-slate-900/85 text-[10px] font-bold text-slate-300 px-2 py-0.5 rounded-md">
                    #{project.sort_order}
                  </span>
                  {project.is_client_work && (
                    <span className="absolute bottom-2 left-2 bg-emerald-500/90 text-[10px] font-semibold text-white px-2 py-0.5 rounded-full">
                      Freelance · Client{project.client_name ? ` — ${project.client_name}` : ""}
                    </span>
                  )}
                </div>

                <h3 className="text-sm font-bold text-white mb-1.5 line-clamp-1">
                  {project.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 mb-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {(project.tags || []).slice(0, 3).map((tag, i) => (
                    <span
                      key={i}
                      className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700/50"
                    >
                      {tag}
                    </span>
                  ))}
                  {(project.tags || []).length > 3 && (
                    <span className="text-[10px] text-slate-500">
                      +{(project.tags || []).length - 3} lainnya
                    </span>
                  )}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-800/80">
                <div className="flex items-center gap-2">
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 text-slate-400 hover:text-white bg-slate-800/60 rounded-lg hover:bg-slate-800 transition-colors"
                      title="Lihat GitHub"
                    >
                      <FaGithub className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.project_url && (
                    <a
                      href={project.project_url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 text-slate-400 hover:text-violet-400 bg-slate-800/60 rounded-lg hover:bg-slate-800 transition-colors"
                      title="Lihat Live Demo"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(project)}
                    className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-violet-300 bg-violet-500/10 hover:bg-violet-500/20 border border-violet-500/30 rounded-lg transition-colors"
                  >
                    <Edit2 className="w-3 h-3" />
                    <span>Edit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(project)}
                    disabled={deletingId === project.id}
                    className="p-1.5 text-rose-400 hover:text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 rounded-lg transition-colors disabled:opacity-50"
                    title="Hapus Proyek"
                  >
                    {deletingId === project.id ? (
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
      )}

      {/* Modal / Form Drawer */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl my-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={handleCancel}
              className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white bg-slate-800 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold text-white mb-1">
              {formData.id ? "Edit Detail Proyek" : "Tambah Proyek Baru"}
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              Isi data lengkap proyek Anda dan lihat live preview di sisi kanan.
            </p>

            <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Form inputs */}
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Judul Proyek *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    placeholder="misal: Beach Waste Detection with YOLOv5"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Kategori *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                    placeholder="misal: Deep Learning, Machine Learning, Data Analytics"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Deskripsi Ringkas *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    placeholder="Jelaskan tujuan, metode machine learning yang diterapkan, dan dampak solusinya..."
                    className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none transition-colors resize-none"
                  />
                </div>

                {/* Image Uploader */}
                <ImageUploader
                  value={formData.image_url}
                  onChange={(url, meta) => {
                    if (meta?.uploaded) draft.track(url);
                    setFormData((prev) => ({ ...prev, image_url: url }));
                  }}
                  folder="projects"
                  label="Thumbnail / Screenshot Proyek *"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                      URL Repositori GitHub
                    </label>
                    <input
                      type="url"
                      value={formData.github_url || ""}
                      onChange={(e) =>
                        setFormData({ ...formData, github_url: e.target.value })
                      }
                      placeholder="https://github.com/..."
                      className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-4 py-2 text-sm text-white focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                      URL Live Demo / Website
                    </label>
                    <input
                      type="url"
                      value={formData.project_url || ""}
                      onChange={(e) =>
                        setFormData({ ...formData, project_url: e.target.value })
                      }
                      placeholder="https://my-app.streamlit.app"
                      className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-4 py-2 text-sm text-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Tech Stack Tags (Pisahkan dengan koma)
                  </label>
                  <input
                    type="text"
                    value={tagInput}
                    onChange={handleTagChange}
                    placeholder="Python, PyTorch, YOLOv5, React"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.is_featured}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          is_featured: e.target.checked,
                        })
                      }
                      className="w-4 h-4 rounded text-violet-600 bg-slate-950 border-slate-800 focus:ring-violet-500"
                    />
                    <span className="text-xs font-semibold text-slate-300">
                      Tampilkan di Featured Portfolio
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={!!formData.is_client_work}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          is_client_work: e.target.checked,
                        })
                      }
                      className="w-4 h-4 rounded text-emerald-600 bg-slate-950 border-slate-800 focus:ring-emerald-500"
                    />
                    <span className="text-xs font-semibold text-slate-300">
                      Proyek Freelance / Klien
                    </span>
                  </label>
                </div>

                {formData.is_client_work && (
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                      Nama Klien (opsional)
                    </label>
                    <input
                      type="text"
                      value={formData.client_name || ""}
                      onChange={(e) => setFormData({ ...formData, client_name: e.target.value })}
                      placeholder="misal: Education client"
                      className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                    />
                    <span className="text-[10px] text-slate-500 mt-1 block">
                      Proyek ini mendapat badge &quot;Freelance · Client&quot; dan masuk tab &quot;Client Work&quot; di website.
                    </span>
                  </div>
                )}
              </div>

              {/* Right Column: Live Preview */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-violet-400 mb-3 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Live Visitor Preview</span>
                  </label>
                  <ProjectLivePreview data={formData} />
                </div>

                <div className="flex items-center justify-end gap-3 pt-8 border-t border-slate-800 mt-8">
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-violet-600/30 transition-all active:scale-95 disabled:opacity-50"
                  >
                    {saving ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Menyimpan ke Supabase...</span>
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Simpan Perubahan</span>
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

export default ProjectEditor;
