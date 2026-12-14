import React, { useState, useEffect } from "react";
import {
  Mail,
  Trash2,
  CheckCircle,
  Clock,
  MapPin,
  DollarSign,
  Reply,
  Inbox,
  Sparkles,
} from "lucide-react";
import {
  getContactMessages,
  markMessageAsRead,
  deleteContactMessage,
} from "@/services/contentService";
import { useToast } from "@/components/common/Toast";
import { AdminContentSkeleton } from "@/components/admin/AdminSkeleton";

const MessagesInbox = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const fetchMessages = React.useCallback(async () => {
    try {
      setLoading(true);
      const data = await getContactMessages();
      setMessages(data);
    } catch (err) {
      console.error(err);
      addToast("Gagal memuat pesan masuk", "error");
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  const handleToggleRead = async (msg) => {
    try {
      await markMessageAsRead(msg.id, !msg.is_read);
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, is_read: !m.is_read } : m))
      );
    } catch {
      addToast("Gagal memperbarui status pesan", "error");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Hapus pesan ini dari inbox?")) return;
    try {
      await deleteContactMessage(id);
      setMessages((prev) => prev.filter((m) => m.id !== id));
      addToast("Pesan dihapus", "success");
    } catch {
      addToast("Gagal menghapus pesan", "error");
    }
  };

  const unreadCount = messages.filter((m) => !m.is_read).length;

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/60 border border-slate-800 p-4 rounded-2xl">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Mail className="w-5 h-5 text-violet-400" />
            <span>Pesan Masuk Form Kontak</span>
            {unreadCount > 0 && (
              <span className="text-xs bg-rose-500/20 text-rose-300 font-semibold px-2.5 py-0.5 rounded-full border border-rose-500/30 animate-pulse">
                {unreadCount} Belum Dibaca
              </span>
            )}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Daftar penawaran proyek, ajakan kolaborasi, dan pesan dari pengunjung portofolio.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchMessages}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-colors"
        >
          <span>Refresh Inbox</span>
        </button>
      </div>

      {loading ? (
        <AdminContentSkeleton rows={3} />
      ) : messages.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 bg-slate-900/40 border border-slate-800 rounded-3xl text-center">
          <div className="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-500 mb-3">
            <Inbox className="w-7 h-7" />
          </div>
          <h3 className="text-sm font-bold text-white mb-1">Inbox Masih Kosong</h3>
          <p className="text-xs text-slate-400 max-w-sm">
            Belum ada pesan yang masuk melalui form kontak publik website portofolio Anda.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`p-5 rounded-2xl border transition-all duration-300 ${
                msg.is_read
                  ? "bg-slate-900/60 border-slate-800"
                  : "bg-slate-900 border-violet-500/40 shadow-lg shadow-violet-500/5"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                      msg.is_read ? "bg-slate-700" : "bg-violet-500 shadow-md shadow-violet-500"
                    }`}
                  />
                  <h3 className="text-sm font-bold text-white">{msg.name}</h3>
                  <span className="text-xs text-slate-400">&lt;{msg.email}&gt;</span>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{new Date(msg.created_at).toLocaleString("id-ID")}</span>
                </div>
              </div>

              <div className="bg-slate-950/70 rounded-xl p-4 border border-slate-800/80 mb-4">
                <h4 className="text-xs font-bold text-violet-300 mb-1.5 flex items-center gap-1.5">
                  <span>Subjek: {msg.subject}</span>
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">
                  {msg.message}
                </p>

                {(msg.location || msg.budget) && (
                  <div className="flex flex-wrap items-center gap-4 mt-3 pt-3 border-t border-slate-800/80 text-[11px] text-slate-400">
                    {msg.location && (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-500" />
                        <span>Lokasi: {msg.location}</span>
                      </span>
                    )}
                    {msg.budget && (
                      <span className="flex items-center gap-1">
                        <DollarSign className="w-3 h-3 text-emerald-400" />
                        <span>Budget: {msg.budget}</span>
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => handleToggleRead(msg)}
                  className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border transition-colors ${
                    msg.is_read
                      ? "text-slate-400 bg-slate-800/60 border-slate-700 hover:text-white"
                      : "text-emerald-400 bg-emerald-500/10 border-emerald-500/30 hover:bg-emerald-500/20"
                  }`}
                >
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>{msg.is_read ? "Tandai Belum Dibaca" : "Tandai Sudah Dibaca"}</span>
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(
                      msg.subject
                    )}`}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-violet-600 hover:bg-violet-500 text-white rounded-lg text-xs font-semibold shadow transition-colors"
                  >
                    <Reply className="w-3.5 h-3.5" />
                    <span>Balas via Email</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleDelete(msg.id)}
                    className="p-1.5 text-rose-400 hover:bg-rose-500/20 border border-rose-500/30 rounded-lg transition-colors"
                    title="Hapus Pesan"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MessagesInbox;
