import { supabase, isSupabaseConfigured } from "@/lib/supabaseClient";
import {
  fallbackProfile,
  fallbackFocusAreas,
  fallbackProjects,
  fallbackCertificates,
  fallbackEducationTimeline,
  fallbackSkills,
} from "@/data/fallbackData";

// Helper to handle Supabase error or fallback
const handleResult = (data, error, fallback) => {
  if (error) {
    console.warn("[ContentService] Supabase query error, using fallback:", error.message);
    return fallback;
  }
  return data && data.length > 0 ? data : fallback;
};

// ==========================================
// 1. PROFILE
// ==========================================
export const getProfile = async () => {
  if (!isSupabaseConfigured) return fallbackProfile;
  try {
    const { data, error } = await supabase
      .from("profile")
      .select("*")
      .limit(1)
      .maybeSingle();

    if (error || !data) {
      console.warn("[ContentService] Profile not found, using fallback.");
      return fallbackProfile;
    }
    return data;
  } catch (err) {
    console.error("[ContentService] getProfile exception:", err);
    return fallbackProfile;
  }
};

export const updateProfile = async (profileData) => {
  if (!isSupabaseConfigured) {
    throw new Error("Supabase is not configured in .env");
  }
  const { id, ...updateFields } = profileData;
  delete updateFields.created_at;
  delete updateFields.updated_at;

  const { data, error } = await supabase
    .from("profile")
    .upsert({ id: id || "00000000-0000-0000-0000-000000000001", ...updateFields })
    .select()
    .single();

  if (error) throw error;
  return data;
};

// ==========================================
// 2. FOCUS AREAS
// ==========================================
export const getFocusAreas = async () => {
  if (!isSupabaseConfigured) return fallbackFocusAreas;
  try {
    const { data, error } = await supabase
      .from("focus_areas")
      .select("*")
      .order("sort_order", { ascending: true });

    return handleResult(data, error, fallbackFocusAreas);
  } catch {
    return fallbackFocusAreas;
  }
};

export const upsertFocusArea = async (item) => {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured.");
  const { data, error } = await supabase.from("focus_areas").upsert(item).select().single();
  if (error) throw error;
  return data;
};

export const deleteFocusArea = async (id) => {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured.");
  const { error } = await supabase.from("focus_areas").delete().eq("id", id);
  if (error) throw error;
};

// ==========================================
// 3. PROJECTS
// ==========================================
export const getProjects = async () => {
  if (!isSupabaseConfigured) return fallbackProjects;
  try {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true });

    return handleResult(data, error, fallbackProjects);
  } catch {
    return fallbackProjects;
  }
};

export const upsertProject = async (project) => {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured.");
  const payload = { ...project };
  if (!payload.id) delete payload.id;

  const { data, error } = await supabase
    .from("projects")
    .upsert(payload)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteProject = async (id) => {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured.");
  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) throw error;
};

export const reorderProjects = async (projectsList) => {
  if (!isSupabaseConfigured) return projectsList;
  const updates = projectsList.map((item, index) => ({
    id: item.id,
    title: item.title,
    category: item.category,
    description: item.description,
    image_url: item.image_url,
    project_url: item.project_url,
    github_url: item.github_url,
    tags: item.tags,
    is_featured: item.is_featured,
    sort_order: index + 1,
  }));

  const { data, error } = await supabase.from("projects").upsert(updates).select();
  if (error) throw error;
  return data;
};

// ==========================================
// 4. CERTIFICATES
// ==========================================
export const getCertificates = async () => {
  if (!isSupabaseConfigured) return fallbackCertificates;
  try {
    const { data, error } = await supabase
      .from("certificates")
      .select("*")
      .order("sort_order", { ascending: true });

    return handleResult(data, error, fallbackCertificates);
  } catch {
    return fallbackCertificates;
  }
};

export const upsertCertificate = async (cert) => {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured.");
  const payload = { ...cert };
  if (!payload.id) delete payload.id;

  const { data, error } = await supabase
    .from("certificates")
    .upsert(payload)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteCertificate = async (id) => {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured.");
  const { error } = await supabase.from("certificates").delete().eq("id", id);
  if (error) throw error;
};

// ==========================================
// 5. EDUCATION & TIMELINE
// ==========================================
export const getEducationTimeline = async () => {
  if (!isSupabaseConfigured) return fallbackEducationTimeline;
  try {
    const { data, error } = await supabase
      .from("education_timeline")
      .select("*")
      .order("sort_order", { ascending: true });

    return handleResult(data, error, fallbackEducationTimeline);
  } catch {
    return fallbackEducationTimeline;
  }
};

export const upsertEducationTimeline = async (item) => {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured.");
  const payload = { ...item };
  if (!payload.id) delete payload.id;

  const { data, error } = await supabase
    .from("education_timeline")
    .upsert(payload)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteEducationTimeline = async (id) => {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured.");
  const { error } = await supabase.from("education_timeline").delete().eq("id", id);
  if (error) throw error;
};

// ==========================================
// 6. SKILLS
// ==========================================
export const getSkills = async () => {
  if (!isSupabaseConfigured) return fallbackSkills;
  try {
    const { data, error } = await supabase
      .from("skills")
      .select("*")
      .order("sort_order", { ascending: true });

    return handleResult(data, error, fallbackSkills);
  } catch {
    return fallbackSkills;
  }
};

export const upsertSkill = async (skill) => {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured.");
  const payload = { ...skill };
  if (!payload.id) delete payload.id;

  const { data, error } = await supabase
    .from("skills")
    .upsert(payload)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteSkill = async (id) => {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured.");
  const { error } = await supabase.from("skills").delete().eq("id", id);
  if (error) throw error;
};

// ==========================================
// 7. CONTACT MESSAGES (INBOX)
// ==========================================
export const getContactMessages = async () => {
  if (!isSupabaseConfigured) return [];
  const { data, error } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data || [];
};

export const submitContactMessage = async (msg) => {
  if (!isSupabaseConfigured) {
    console.log("[Mock Submit Contact Message]:", msg);
    return { success: true, mock: true };
  }
  const { data, error } = await supabase
    .from("contact_messages")
    .insert([msg])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const markMessageAsRead = async (id, isRead = true) => {
  if (!isSupabaseConfigured) return;
  const { data, error } = await supabase
    .from("contact_messages")
    .update({ is_read: isRead })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteContactMessage = async (id) => {
  if (!isSupabaseConfigured) return;
  const { error } = await supabase.from("contact_messages").delete().eq("id", id);
  if (error) throw error;
};
