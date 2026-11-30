import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { PROJECTS as DEFAULT_PROJECTS } from '../data/films';
import {
  DEFAULT_SITE_CONTENT,
  cloneDefaultSiteContent,
  mergeSiteContent,
} from '../data/defaultSiteContent';
import { prepareImageForUpload } from '../utils/imageUpload';

const ProjectsContext = createContext();

const STORAGE_KEY = 'pankaj_portfolio_projects_v1';
const INQUIRIES_STORAGE_KEY = 'pankaj_portfolio_inquiries_v1';
const SITE_CONTENT_STORAGE_KEY = 'pankaj_portfolio_site_content_v1';
const SESSION_TOKEN_KEY = 'pankaj_portfolio_admin_session';
const LEGACY_TOKEN_KEY = 'pankaj_portfolio_admin_token';
const API_BASE = '';

export function ProjectsProvider({ children }) {
  const [projects, setProjects] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return DEFAULT_PROJECTS;
  });

  const [siteContent, setSiteContent] = useState(() => {
    try {
      const saved = localStorage.getItem(SITE_CONTENT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return mergeSiteContent(DEFAULT_SITE_CONTENT, parsed);
      }
    } catch (e) {}
    return cloneDefaultSiteContent();
  });

  const [token, setToken] = useState(() => {
    try {
      localStorage.removeItem(LEGACY_TOKEN_KEY);
      return sessionStorage.getItem(SESSION_TOKEN_KEY) || null;
    } catch (e) {
      return null;
    }
  });

  const [isSessionVerified, setIsSessionVerified] = useState(false);
  const [authChecking, setAuthChecking] = useState(() => {
    try {
      return Boolean(sessionStorage.getItem(SESSION_TOKEN_KEY));
    } catch (e) {
      return false;
    }
  });

  const isAdmin = Boolean(token && isSessionVerified);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [isServerConnected, setIsServerConnected] = useState(false);
  const [inquiries, setInquiries] = useState([]);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  }, []);

  const clearAuthSession = useCallback(() => {
    setToken(null);
    setIsSessionVerified(false);
    setInquiries([]);
    try {
      sessionStorage.removeItem(SESSION_TOKEN_KEY);
      localStorage.removeItem(LEGACY_TOKEN_KEY);
      localStorage.removeItem(INQUIRIES_STORAGE_KEY);
    } catch (e) {}
  }, []);

  // Verify any existing session token with backend on mount
  useEffect(() => {
    let cancelled = false;

    async function verifyExistingSession() {
      if (!token) {
        if (!cancelled) {
          setIsSessionVerified(false);
          setAuthChecking(false);
        }
        return;
      }

      if (isSessionVerified) {
        if (!cancelled) setAuthChecking(false);
        return;
      }

      try {
        const res = await fetch(`${API_BASE}/api/auth/verify`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!cancelled) {
          if (res.ok) {
            setIsSessionVerified(true);
          } else {
            clearAuthSession();
          }
        }
      } catch (err) {
        if (!cancelled) {
          clearAuthSession();
        }
      } finally {
        if (!cancelled) {
          setAuthChecking(false);
        }
      }
    }

    verifyExistingSession();
    return () => {
      cancelled = true;
    };
  }, [token, isSessionVerified, clearAuthSession]);

  // Keep document title synchronized with CMS Brand title
  useEffect(() => {
    if (siteContent?.brand?.pageTitle) {
      document.title = siteContent.brand.pageTitle;
    }
  }, [siteContent?.brand?.pageTitle]);

  // Fetch public projects from backend API
  const fetchProjectsFromBackend = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/api/projects`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setProjects(data);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
          setIsServerConnected(true);
          return;
        }
      }
    } catch (err) {
      setIsServerConnected(false);
    }
  }, []);

  // Fetch public site content from backend API
  const fetchSiteContentFromBackend = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/api/site-content`);
      if (res.ok) {
        const data = await res.json();
        if (data && data.content) {
          const merged = mergeSiteContent(DEFAULT_SITE_CONTENT, data.content);
          setSiteContent(merged);
          localStorage.setItem(SITE_CONTENT_STORAGE_KEY, JSON.stringify(merged));
        }
        setIsServerConnected(true);
      }
    } catch (err) {}
  }, []);

  // Fetch inquiries from backend (Admin only)
  const fetchInquiries = useCallback(async () => {
    if (!token || !isSessionVerified) return;

    try {
      const res = await fetch(`${API_BASE}/api/inquiries`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.status === 401 || res.status === 403) {
        clearAuthSession();
        return;
      }
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          setInquiries(data);
        }
      }
    } catch (err) {
      console.warn('Could not fetch inquiries:', err);
    }
  }, [token, isSessionVerified, clearAuthSession]);

  useEffect(() => {
    fetchProjectsFromBackend();
    fetchSiteContentFromBackend();
  }, [fetchProjectsFromBackend, fetchSiteContentFromBackend]);

  useEffect(() => {
    if (isAdmin) {
      fetchInquiries();
    }
  }, [isAdmin, fetchInquiries]);

  // Helper for authenticated admin API requests
  const adminFetch = useCallback(
    async (url, options = {}) => {
      if (!token || !isSessionVerified) {
        throw new Error('Unauthorized: Admin login required');
      }
      const res = await fetch(`${API_BASE}${url}`, {
        ...options,
        headers: {
          ...(options.headers || {}),
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.status === 401 || res.status === 403) {
        clearAuthSession();
        showToast('Admin session expired. Please login again.');
        throw new Error('Unauthorized');
      }
      return res;
    },
    [token, isSessionVerified, clearAuthSession, showToast]
  );

  // Save entire site content object to backend (Admin only)
  const saveSiteContent = useCallback(
    async (nextContent, successText = 'Website content updated live!') => {
      if (!isAdmin) {
        showToast('Admin login required to save changes.');
        return { success: false, synced: false };
      }

      const merged = mergeSiteContent(DEFAULT_SITE_CONTENT, nextContent);

      try {
        const res = await adminFetch('/api/site-content', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ content: merged }),
        });
        if (res.ok) {
          setSiteContent(merged);
          try {
            localStorage.setItem(SITE_CONTENT_STORAGE_KEY, JSON.stringify(merged));
          } catch (e) {}
          setIsServerConnected(true);
          showToast(successText);
          return { success: true, synced: true };
        }
      } catch (err) {
        console.warn('Site content save failed:', err);
      }

      showToast('Could not save changes. Please verify server connection and login.');
      return { success: false, synced: false };
    },
    [isAdmin, adminFetch, showToast]
  );

  const resetSiteContent = useCallback(
    async (sectionKey = null) => {
      if (!isAdmin) return false;
      const label = sectionKey ? `"${sectionKey}" section` : 'entire website text & photos';
      if (!window.confirm(`Reset ${label} back to original defaults?`)) {
        return false;
      }
      const defaults = cloneDefaultSiteContent();
      const next = sectionKey
        ? { ...siteContent, [sectionKey]: defaults[sectionKey] }
        : defaults;
      const res = await saveSiteContent(
        next,
        sectionKey ? `Reset ${sectionKey} section to defaults.` : 'All website content reset to defaults.'
      );
      return Boolean(res?.success);
    },
    [isAdmin, siteContent, saveSiteContent]
  );

  // Login — Server-verified only (zero client-side password bypass)
  const login = async (password) => {
    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();
      if (res.ok && data.success && data.token) {
        try {
          sessionStorage.setItem(SESSION_TOKEN_KEY, data.token);
        } catch (e) {}
        setToken(data.token);
        setIsSessionVerified(true);
        setAuthChecking(false);
        setAdminModalOpen(false);
        setDashboardOpen(true);
        showToast('Admin access granted! Connected to Studio CMS backend.');
        return { success: true };
      }

      return {
        success: false,
        message: data?.message || 'Invalid security passkey. Access denied.',
      };
    } catch (err) {
      return {
        success: false,
        message: 'Could not reach authentication server. Please try again.',
      };
    }
  };

  // Logout — Revoke session server-side & clear local state
  const logout = async () => {
    const activeToken = token;
    clearAuthSession();
    setDashboardOpen(false);

    if (activeToken) {
      try {
        await fetch(`${API_BASE}/api/auth/logout`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${activeToken}` },
        });
      } catch (err) {}
    }

    showToast('Logged out of Admin Portal.');
  };

  // Add Project (Admin only)
  const addProject = async (newProject) => {
    if (!isAdmin) return null;
    const id = newProject.id || `proj-${Date.now()}`;
    const projectWithId = {
      ...newProject,
      id,
      year: newProject.year || new Date().getFullYear().toString(),
    };

    try {
      const res = await adminFetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(projectWithId),
      });
      if (res.ok) {
        const savedProject = await res.json();
        setProjects((prev) => {
          const updated = [projectWithId, ...prev];
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
          } catch (e) {}
          return updated;
        });
        showToast(`"${savedProject.title || projectWithId.title}" saved to database!`);
        return savedProject;
      }
    } catch (err) {
      console.warn('Backend sync error:', err);
    }

    showToast('Failed to add project. Please ensure you are logged in.');
    return null;
  };

  // Update Project (Admin only)
  const updateProject = async (id, updatedData) => {
    if (!isAdmin) return;

    try {
      const res = await adminFetch(`/api/projects/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData),
      });
      if (res.ok) {
        setProjects((prev) => {
          const updated = prev.map((p) => (p.id === id ? { ...p, ...updatedData } : p));
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
          } catch (e) {}
          return updated;
        });
        showToast('Project updated in database!');
        return;
      }
    } catch (err) {}

    showToast('Failed to update project.');
  };

  // Delete Project (Admin only)
  const deleteProject = async (id) => {
    if (!isAdmin) return;
    const projectToDelete = projects.find((p) => p.id === id);

    try {
      const res = await adminFetch(`/api/projects/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setProjects((prev) => {
          const updated = prev.filter((p) => p.id !== id);
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
          } catch (e) {}
          return updated;
        });
        showToast(`Project "${projectToDelete?.title || 'Selected'}" deleted from database.`);
        return;
      }
    } catch (err) {}

    showToast('Failed to delete project.');
  };

  // Upload image to backend (Admin only)
  const uploadImage = async (file) => {
    if (!isAdmin) return null;

    try {
      const prepared = await prepareImageForUpload(file);
      const formData = new FormData();
      formData.append('image', prepared);

      const res = await adminFetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        return data.url;
      }
    } catch (err) {
      console.error('File upload error:', err);
    }
    return null;
  };

  // Reset to default catalogue (Admin only)
  const resetToDefaults = async () => {
    if (!isAdmin) return;
    if (window.confirm('Restore 7 default showcase projects? This will update the live portfolio for everyone.')) {
      try {
        const res = await adminFetch('/api/projects', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(DEFAULT_PROJECTS),
        });
        if (res.ok) {
          setProjects(DEFAULT_PROJECTS);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PROJECTS));
          showToast('Default projects restored in Cloudflare KV database.');
          return;
        }
      } catch (err) {}
      showToast('Failed to reset default projects.');
    }
  };

  // Public Contact Form Submit
  const submitInquiry = async (inquiryData) => {
    try {
      const res = await fetch(`${API_BASE}/api/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inquiryData),
      });
      const data = await res.json();
      if (data.success && data.inquiry) {
        showToast('Your message has been delivered directly to Pankaj!');
        return { success: true };
      }
    } catch (err) {
      console.warn('Backend inquiry error:', err);
    }
    return { success: false, message: 'Could not send inquiry. Please reach out via direct email.' };
  };

  // Toggle Inquiry Read (Admin only)
  const toggleInquiryRead = async (id) => {
    if (!isAdmin) return;

    try {
      const res = await adminFetch(`/api/inquiries/${id}/read`, {
        method: 'PATCH',
      });
      if (res.ok) {
        setInquiries((prev) =>
          prev.map((i) => (i.id === id ? { ...i, status: i.status === 'read' ? 'unread' : 'read' } : i))
        );
      }
    } catch (err) {}
  };

  // Delete Inquiry (Admin only)
  const deleteInquiry = async (id) => {
    if (!isAdmin) return;

    try {
      const res = await adminFetch(`/api/inquiries/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setInquiries((prev) => prev.filter((i) => i.id !== id));
        showToast('Inquiry deleted.');
      }
    } catch (err) {}
  };

  return (
    <ProjectsContext.Provider
      value={{
        projects,
        siteContent,
        saveSiteContent,
        resetSiteContent,
        inquiries,
        unreadInquiriesCount: inquiries.filter((i) => i.status === 'unread').length,
        isAdmin,
        authChecking,
        isServerConnected,
        adminModalOpen,
        setAdminModalOpen,
        dashboardOpen,
        setDashboardOpen,
        toastMessage,
        showToast,
        login,
        logout,
        addProject,
        updateProject,
        deleteProject,
        uploadImage,
        resetToDefaults,
        fetchProjectsFromBackend,
        fetchSiteContentFromBackend,
        fetchInquiries,
        submitInquiry,
        toggleInquiryRead,
        deleteInquiry,
      }}
    >
      {children}
    </ProjectsContext.Provider>
  );
}

export function useProjects() {
  const context = useContext(ProjectsContext);
  if (!context) {
    throw new Error('useProjects must be used within a ProjectsProvider');
  }
  return context;
}
