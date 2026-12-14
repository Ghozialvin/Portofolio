import { useState, useEffect, useCallback } from "react";
import {
  getProfile,
  getFocusAreas,
  getProjects,
  getCertificates,
  getEducationTimeline,
  getSkills,
} from "@/services/contentService";

export const usePortfolioData = () => {
  const [profile, setProfile] = useState(null);
  const [focusAreas, setFocusAreas] = useState([]);
  const [projects, setProjects] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [timeline, setTimeline] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAllData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [
        profileData,
        focusData,
        projectsData,
        certsData,
        timelineData,
        skillsData,
      ] = await Promise.all([
        getProfile(),
        getFocusAreas(),
        getProjects(),
        getCertificates(),
        getEducationTimeline(),
        getSkills(),
      ]);

      setProfile(profileData);
      setFocusAreas(focusData);
      setProjects(projectsData);
      setCertificates(certsData);
      setTimeline(timelineData);
      setSkills(skillsData);
    } catch (err) {
      console.error("[usePortfolioData] Failed to fetch portfolio data:", err);
      setError(err.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  return {
    profile,
    focusAreas,
    projects,
    certificates,
    timeline,
    skills,
    loading,
    error,
    refresh: fetchAllData,
  };
};

