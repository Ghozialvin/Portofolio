import React from "react";
import { useLocation } from "react-router-dom";
import {
  FolderKanban,
  Award,
  User,
  Wrench,
  GraduationCap,
  Mail,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { usePortfolioData } from "@/hooks/usePortfolioData";
import ProjectEditor from "@/components/admin/editors/ProjectEditor";
import CertificateEditor from "@/components/admin/editors/CertificateEditor";
import ProfileEditor from "@/components/admin/editors/ProfileEditor";
import SkillEditor from "@/components/admin/editors/SkillEditor";
import TimelineEditor from "@/components/admin/editors/TimelineEditor";
import MessagesInbox from "@/components/admin/editors/MessagesInbox";
import { AdminContentSkeleton } from "@/components/admin/AdminSkeleton";

const AdminDashboard = () => {
  const location = useLocation();
  const {
    profile,
    focusAreas,
    projects,
    certificates,
    timeline,
    skills,
    loading,
    refresh,
  } = usePortfolioData();

  // Determine active view based on URL path
  const path = location.pathname;

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Top Banner Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">Total Proyek</span>
            <FolderKanban className="w-4 h-4 text-violet-400" />
          </div>
          <p className="text-2xl font-black text-white">{projects.length}</p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">Sertifikasi</span>
            <Award className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-black text-white">{certificates.length}</p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">Skills & Tools</span>
            <Wrench className="w-4 h-4 text-sky-400" />
          </div>
          <p className="text-2xl font-black text-white">{skills.length}</p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">Milestone Karir</span>
            <GraduationCap className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-black text-white">{timeline.length}</p>
        </div>
      </div>

      {loading ? (
        <AdminContentSkeleton />
      ) : (
        <div>
          {path === "/admin/certificates" && (
            <CertificateEditor
              certificates={certificates}
              onRefresh={refresh}
            />
          )}

          {path === "/admin/profile" && (
            <ProfileEditor
              profile={profile}
              focusAreas={focusAreas}
              onRefresh={refresh}
            />
          )}

          {path === "/admin/skills" && (
            <SkillEditor skills={skills} onRefresh={refresh} />
          )}

          {path === "/admin/timeline" && (
            <TimelineEditor timeline={timeline} onRefresh={refresh} />
          )}

          {path === "/admin/messages" && <MessagesInbox />}

          {(path === "/admin" || path === "/admin/") && (
            <ProjectEditor projects={projects} onRefresh={refresh} />
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

