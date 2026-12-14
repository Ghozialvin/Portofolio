import React from "react";
import { ExternalLink, Eye, Sparkles } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { assetUrl } from "@/lib/assetUrl";

export const ProjectLivePreview = ({ data }) => {
  const {
    title = "Judul Proyek",
    category = "Kategori",
    description = "Deskripsi proyek akan tampil di sini secara real-time saat Anda mengetik...",
    image_url = "",
    project_url = "",
    github_url = "",
    tags = ["Tag 1", "Tag 2"],
    is_client_work = false,
  } = data || {};

  return (
    <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 shadow-xl max-w-sm w-full mx-auto transition-all hover:border-violet-500/40">
      <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-800 mb-4 border border-slate-700/50">
        {image_url ? (
          <img
            src={assetUrl(image_url)}
            alt={title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-slate-500">
            <Eye className="w-8 h-8 mb-2 opacity-50" />
            <span className="text-xs">Preview Gambar</span>
          </div>
        )}
        <div className="absolute top-2 left-2 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-semibold text-violet-300 border border-violet-500/20">
          {category || "Kategori"}
        </div>
        {is_client_work && (
          <div className="absolute bottom-2 left-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-2.5 py-1 text-[10px] font-semibold text-white">
            Freelance · Client
          </div>
        )}
      </div>

      <h3 className="text-base font-bold text-white mb-2 line-clamp-1">
        {title || "Judul Proyek"}
      </h3>
      <p className="text-xs text-slate-400 leading-relaxed mb-4 line-clamp-3">
        {description || "Deskripsi..."}
      </p>

      {/* Tags */}
      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-[10px] bg-slate-800/80 text-slate-300 px-2 py-0.5 rounded-md border border-slate-700/50"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Links */}
      <div className="flex items-center justify-between pt-3 border-t border-slate-800">
        {github_url ? (
          <a
            href={github_url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
          >
            <FaGithub className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
        ) : (
          <span />
        )}

        {project_url && (
          <a
            href={project_url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-xs font-semibold text-violet-400 hover:text-violet-300 transition-colors"
          >
            <span>Live Demo</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  );
};

export const CertificateLivePreview = ({ data }) => {
  const {
    title = "Nama Sertifikasi",
    issuer = "Penerbit",
    issue_date = "Tanggal Penerbitan",
    image_url = "",
    category = "Certification",
  } = data || {};

  return (
    <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 shadow-xl max-w-sm w-full mx-auto transition-all hover:border-violet-500/40">
      <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-slate-800 mb-3 border border-slate-700/50">
        {image_url ? (
          <img
            src={assetUrl(image_url)}
            alt={title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-slate-500">
            <Eye className="w-8 h-8 mb-2 opacity-50" />
            <span className="text-xs">Preview Sertifikat</span>
          </div>
        )}
        <div className="absolute top-2 right-2 bg-slate-950/80 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-emerald-400 border border-emerald-500/20">
          {category}
        </div>
      </div>

      <p className="text-[11px] text-violet-400 font-medium">{issuer}</p>
      <h4 className="text-sm font-bold text-white mb-1 line-clamp-2">{title}</h4>
      <p className="text-xs text-slate-500">{issue_date}</p>
    </div>
  );
};
