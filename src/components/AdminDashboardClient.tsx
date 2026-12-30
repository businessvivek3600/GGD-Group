"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  FolderKanban,
  Wrench,
  MessageSquareQuote,
  Inbox,
  FileEdit,
  LogOut,
  Plus,
  Trash2,
  Edit3,
  Upload,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Lock,
  Save,
  X,
  Search,
  Eye,
  EyeOff,
  Menu,
  ShieldCheck,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import {
  Enquiry,
  EnquiryStatus,
  Project,
  ProjectCategory,
  Service,
  SiteContent,
  Testimonial,
} from "@/lib/types";

type Tab =
  | "overview"
  | "enquiries"
  | "projects"
  | "services"
  | "testimonials"
  | "content"
  | "security";

interface Stats {
  totalEnquiries: number;
  totalProjects: number;
  activeServices: number;
  publishedTestimonials: number;
  byStatus: Record<EnquiryStatus, number>;
  byType: { contact: number; estimate: number };
  byService: { service: string; count: number }[];
  trend: { date: string; count: number }[];
}

const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Residential Brickwork",
  "Commercial Brickwork",
  "Architectural Brickwork",
  "Blockwork",
  "Feature Walls",
  "Repairs and Restoration",
];

const STATUS_BADGE: Record<EnquiryStatus, string> = {
  new: "bg-[#D89A3C]/20 text-[#8F5E3F] border-[#D89A3C]/50",
  contacted: "bg-sky-50 text-sky-700 border-sky-200",
  in_review: "bg-blue-50 text-blue-700 border-blue-200",
  quoted: "bg-emerald-50 text-emerald-700 border-emerald-200",
  accepted: "bg-emerald-100 text-emerald-800 border-emerald-300",
  declined: "bg-rose-50 text-rose-700 border-rose-200",
  completed: "bg-zinc-200 text-zinc-800 border-zinc-300",
  closed: "bg-zinc-100 text-zinc-600 border-zinc-200",
};

export function AdminDashboardClient() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [toast, setToast] = useState<{ msg: string; kind: "success" | "error" } | null>(null);

  const [stats, setStats] = useState<Stats | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [content, setContent] = useState<SiteContent | null>(null);

  // Filters
  const [enquirySearch, setEnquirySearch] = useState("");
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState<"all" | EnquiryStatus>("all");
  const [projectSearch, setProjectSearch] = useState("");
  const [projectCategoryFilter, setProjectCategoryFilter] = useState("All");

  // Editors & Detail Modals
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [enquiryNotes, setEnquiryNotes] = useState("");
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const [editingService, setEditingService] = useState<Partial<Service> | null>(null);
  const [editingTestimonial, setEditingTestimonial] = useState<Partial<Testimonial> | null>(null);
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  // Password Change
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);

  const notify = (msg: string, kind: "success" | "error" = "success") => {
    setToast({ msg, kind });
    setTimeout(() => setToast(null), 3500);
  };

  const loadAll = useCallback(async () => {
    const [stRes, prRes, srRes, enRes, tsRes, ctRes] = await Promise.all([
      fetch("/api/stats"),
      fetch("/api/projects"),
      fetch("/api/services?all=1"),
      fetch("/api/enquiries"),
      fetch("/api/testimonials?all=1"),
      fetch("/api/content"),
    ]);

    if (stRes.ok) setStats(await stRes.json());
    if (prRes.ok) setProjects((await prRes.json()).projects || []);
    if (srRes.ok) setServices((await srRes.json()).services || []);
    if (enRes.ok) setEnquiries((await enRes.json()).enquiries || []);
    if (tsRes.ok) setTestimonials((await tsRes.json()).testimonials || []);
    if (ctRes.ok) setContent((await ctRes.json()).content || null);
  }, []);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (d.authenticated) {
          setAuthenticated(true);
          setUserEmail(d.user?.email || "");
          loadAll();
        }
      })
      .finally(() => setAuthChecked(true));
  }, [loadAll]);

  const filteredEnquiries = useMemo(() => {
    const q = enquirySearch.trim().toLowerCase();
    return enquiries.filter((e) => {
      const matchesStatus =
        enquiryStatusFilter === "all" || e.status === enquiryStatusFilter;
      const matchesQuery =
        !q ||
        e.name.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        e.service.toLowerCase().includes(q) ||
        e.message.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [enquiries, enquirySearch, enquiryStatusFilter]);

  const filteredProjects = useMemo(() => {
    const q = projectSearch.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCat =
        projectCategoryFilter === "All" || p.category === projectCategoryFilter;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [projects, projectSearch, projectCategoryFilter]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Sign-in failed.");
      } else {
        setAuthenticated(true);
        setUserEmail(data.user.email);
        await loadAll();
      }
    } catch {
      setLoginError("Network error. Please try again.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthenticated(false);
    setLoginPassword("");
    setMobileNavOpen(false);
  };

  const handleImageUpload = async (
    file: File,
    fieldName: string
  ): Promise<string | null> => {
    setUploadingField(fieldName);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error || "Image upload failed.", "error");
        return null;
      }
      notify("Image uploaded successfully.");
      return data.url as string;
    } catch {
      notify("Image upload failed.", "error");
      return null;
    } finally {
      setUploadingField(null);
    }
  };

  const saveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    const isUpdate = Boolean(editingProject.id);
    const res = await fetch("/api/projects", {
      method: isUpdate ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingProject),
    });
    if (res.ok) {
      setEditingProject(null);
      await loadAll();
      notify(isUpdate ? "Project updated." : "Project added.");
    } else {
      notify("Failed to save project.", "error");
    }
  };

  const deleteProject = async (id: string) => {
    if (!confirm("Delete this project permanently?")) return;
    const res = await fetch(`/api/projects?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      await loadAll();
      notify("Project deleted.");
    } else {
      notify("Could not delete project.", "error");
    }
  };

  const saveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    const isUpdate = Boolean(editingService.id);
    const res = await fetch("/api/services", {
      method: isUpdate ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingService),
    });
    if (res.ok) {
      setEditingService(null);
      await loadAll();
      notify(isUpdate ? "Service updated." : "Service created.");
    } else {
      notify("Failed to save service.", "error");
    }
  };

  const saveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTestimonial) return;
    const isUpdate = Boolean(editingTestimonial.id);
    const res = await fetch("/api/testimonials", {
      method: isUpdate ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingTestimonial),
    });
    if (res.ok) {
      setEditingTestimonial(null);
      await loadAll();
      notify(isUpdate ? "Testimonial updated." : "Testimonial added.");
    } else {
      notify("Failed to save testimonial.", "error");
    }
  };

  const deleteTestimonial = async (id: string) => {
    if (!confirm("Delete this testimonial?")) return;
    const res = await fetch(`/api/testimonials?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      await loadAll();
      notify("Testimonial deleted.");
    }
  };

  const updateEnquiryStatus = async (id: string, status: EnquiryStatus) => {
    const res = await fetch("/api/enquiries", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      await loadAll();
      if (selectedEnquiry?.id === id) {
        setSelectedEnquiry({ ...selectedEnquiry, status });
      }
      notify("Enquiry status updated.");
    }
  };

  const saveEnquiryNotes = async () => {
    if (!selectedEnquiry) return;
    const res = await fetch("/api/enquiries", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: selectedEnquiry.id,
        status: selectedEnquiry.status,
        notes: enquiryNotes,
      }),
    });
    if (res.ok) {
      setSelectedEnquiry({ ...selectedEnquiry, notes: enquiryNotes });
      await loadAll();
      notify("Internal notes saved.");
    } else {
      notify("Failed to save notes.", "error");
    }
  };

  const deleteEnquiry = async (id: string) => {
    if (!confirm("Delete this enquiry?")) return;
    const res = await fetch(`/api/enquiries?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      if (selectedEnquiry?.id === id) setSelectedEnquiry(null);
      await loadAll();
      notify("Enquiry deleted.");
    }
  };

  const saveContent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content) return;
    const res = await fetch("/api/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(content),
    });
    if (res.ok) {
      notify("Website content saved live.");
    } else {
      notify("Failed to save website content.", "error");
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      notify("New password must be at least 8 characters.", "error");
      return;
    }
    if (newPassword !== confirmPassword) {
      notify("New passwords do not match.", "error");
      return;
    }
    setSavingPassword(true);
    try {
      const res = await fetch("/api/auth/me", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error || "Could not update password.", "error");
      } else {
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        notify("Admin password updated successfully.");
      }
    } catch {
      notify("Network error while updating password.", "error");
    } finally {
      setSavingPassword(false);
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#141517] text-white flex items-center justify-center">
        <p className="text-xs uppercase tracking-[0.24em] text-[#C59D3F]">
          Loading Admin Portal...
        </p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#141517] blueprint-grid-dark flex items-center justify-center p-5">
        <div className="w-full max-w-md bg-[#FCFBF8] border border-[#E6E0D3] shadow-2xl p-8 sm:p-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#141517] text-[#C59D3F] flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-semibold tracking-[0.06em] text-[#141517]">
                GGD GROUP
              </h1>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#5A5F66]">
                Admin Dashboard Sign-In
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-[10px] uppercase tracking-[0.2em] text-[#5A5F66] mb-1"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                required
                type="email"
                autoComplete="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@ggdgroup.com.au"
                className="w-full bg-white border border-[#E6E0D3] focus:border-[#141517] px-3.5 py-2.5 text-sm outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="admin-password"
                className="block text-[10px] uppercase tracking-[0.2em] text-[#5A5F66] mb-1"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  required
                  type={showLoginPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full bg-white border border-[#E6E0D3] focus:border-[#141517] pl-3.5 pr-10 py-2.5 text-sm outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPassword((s) => !s)}
                  aria-label={showLoginPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5A5F66] hover:text-[#141517] cursor-pointer"
                >
                  {showLoginPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {loginError && (
              <p
                role="alert"
                className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2"
              >
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full bg-[#141517] hover:bg-[#C59D3F] text-white hover:text-[#141517] py-3 text-xs font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer disabled:opacity-60"
            >
              {loggingIn ? "Signing In..." : "Sign In to Dashboard"}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#E6E0D3] flex items-center justify-between text-[11px] text-[#5A5F66]">
            <Link href="/" className="hover:text-[#141517] underline">
              ← Return to Website
            </Link>
            <span>Protected Area</span>
          </div>
        </div>
      </div>
    );
  }

  const NAV_ITEMS: {
    id: Tab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "overview", label: "Overview & Stats", icon: LayoutDashboard },
    { id: "enquiries", label: `Enquiries (${enquiries.length})`, icon: Inbox },
    { id: "projects", label: `Projects (${projects.length})`, icon: FolderKanban },
    { id: "services", label: `Services (${services.length})`, icon: Wrench },
    { id: "testimonials", label: `Testimonials (${testimonials.length})`, icon: MessageSquareQuote },
    { id: "content", label: "Site Content", icon: FileEdit },
    { id: "security", label: "Security", icon: ShieldCheck },
  ];

  const selectTab = (tab: Tab) => {
    setActiveTab(tab);
    setMobileNavOpen(false);
  };

  return (
    <div className="min-h-screen flex bg-[#F4F2EC] text-[#141517]">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 shrink-0 flex-col bg-[#141517] text-white border-r border-white/10">
        <div className="px-6 py-6 border-b border-white/10">
          <p className="font-display text-xl tracking-[0.14em] font-semibold">
            GGD GROUP
          </p>
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#C59D3F] mt-0.5">
            Admin Console
          </p>
        </div>

        <nav aria-label="Admin navigation" className="flex-1 p-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                type="button"
                key={item.id}
                onClick={() => selectTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-xs uppercase tracking-[0.14em] font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#C59D3F] text-[#141517]"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <p className="px-2 text-[10px] text-white/45 truncate">{userEmail}</p>
          <Link
            href="/"
            className="w-full flex items-center justify-center gap-2 border border-white/15 py-2 text-[11px] uppercase tracking-[0.16em] text-white/80 hover:text-[#C59D3F] hover:border-[#C59D3F]/50 transition-colors"
          >
            View Live Site <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2 text-[11px] uppercase tracking-[0.16em] text-white/60 hover:text-red-400 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#141517]/75 md:hidden"
          onClick={() => setMobileNavOpen(false)}
        >
          <aside
            className="w-64 h-full bg-[#141517] text-white flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between">
              <div>
                <p className="font-display text-lg tracking-[0.14em] font-semibold">
                  GGD GROUP
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#C59D3F]">
                  Admin Console
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                aria-label="Close sidebar"
                className="p-1 text-white/70 hover:text-[#C59D3F]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => selectTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-xs uppercase tracking-[0.14em] font-medium ${
                      active
                        ? "bg-[#C59D3F] text-[#141517]"
                        : "text-white/75 hover:bg-white/5"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="p-4 border-t border-white/10 space-y-2">
              <Link
                href="/"
                className="w-full flex items-center justify-center gap-2 border border-white/15 py-2 text-[11px] uppercase tracking-[0.16em] text-white/80"
              >
                View Live Site <ExternalLink className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 py-2 text-[11px] uppercase tracking-[0.16em] text-white/60 hover:text-red-400"
              >
                <LogOut className="w-3.5 h-3.5" /> Sign Out
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="bg-white border-b border-[#E6E0D3] px-5 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open admin menu"
              className="md:hidden p-2 -ml-2 text-[#141517] hover:text-[#B48A2C]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="font-display text-2xl font-medium text-[#141517]">
                {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
              </h1>
              <p className="text-[11px] text-[#5A5F66]">
                GGD GROUP PTY LTD · Content &amp; Lead Management
              </p>
            </div>
          </div>
          <Link
            href="/"
            className="hidden sm:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#5A5F66] hover:text-[#141517]"
          >
            Live Site <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </header>

        {toast && (
          <div
            role={toast.kind === "error" ? "alert" : "status"}
            className={`fixed bottom-6 right-6 z-50 text-white border-l-4 px-5 py-3 shadow-xl flex items-center gap-2 text-xs ${
              toast.kind === "error"
                ? "bg-red-800 border-red-300"
                : "bg-[#141517] border-[#C59D3F]"
            }`}
          >
            {toast.kind === "error" ? (
              <AlertCircle className="w-4 h-4 text-red-200" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-[#C59D3F]" />
            )}
            {toast.msg}
          </div>
        )}

        <main className="p-5 sm:p-8 flex-1 overflow-y-auto space-y-6">
          {/* OVERVIEW */}
          {activeTab === "overview" && stats && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  { label: "Total Enquiries", value: stats.totalEnquiries, accent: true },
                  { label: "Portfolio Projects", value: stats.totalProjects },
                  { label: "Active Services", value: stats.activeServices },
                  { label: "Published Reviews", value: stats.publishedTestimonials },
                ].map((card) => (
                  <div
                    key={card.label}
                    className={`p-6 border ${
                      card.accent
                        ? "bg-[#141517] text-white border-[#141517]"
                        : "bg-white text-[#141517] border-[#E6E0D3]"
                    }`}
                  >
                    <p
                      className={`text-[10px] uppercase tracking-[0.2em] ${
                        card.accent ? "text-[#C59D3F]" : "text-[#5A5F66]"
                      }`}
                    >
                      {card.label}
                    </p>
                    <p className="font-display text-5xl mt-2">{card.value}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 bg-white border border-[#E6E0D3] p-6">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#141517] mb-4">
                    Enquiries — Last 7 Days
                  </h2>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={stats.trend}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#ECE8E0" />
                        <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                        <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Bar dataKey="count" fill="#141517" radius={[2, 2, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-white border border-[#E6E0D3] p-6 space-y-4">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#141517]">
                    Pipeline by Status
                  </h2>
                  <div className="space-y-3 text-sm">
                    {(["new", "in_review", "quoted", "closed"] as EnquiryStatus[]).map(
                      (st) => (
                        <div
                          key={st}
                          className="flex items-center justify-between py-2 border-b border-[#ECE8E0]"
                        >
                          <span className="capitalize text-[#5A5F66]">
                            {st.replace("_", " ")}
                          </span>
                          <span className="font-semibold text-[#141517]">
                            {stats.byStatus[st]}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                  <div className="pt-2 text-xs text-[#5A5F66] flex justify-between">
                    <span>Contact: {stats.byType.contact}</span>
                    <span>Estimates: {stats.byType.estimate}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ENQUIRIES */}
          {activeTab === "enquiries" && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3 justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-[#7A7E85] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={enquirySearch}
                    onChange={(e) => setEnquirySearch(e.target.value)}
                    placeholder="Search client, email, service, or message..."
                    className="w-full bg-white border border-[#E6E0D3] pl-9 pr-3 py-2 text-sm outline-none focus:border-[#141517]"
                  />
                </div>
                <select
                  value={enquiryStatusFilter}
                  onChange={(e) =>
                    setEnquiryStatusFilter(e.target.value as "all" | EnquiryStatus)
                  }
                  className="bg-white border border-[#E6E0D3] px-3 py-2 text-xs uppercase tracking-[0.14em]"
                >
                  <option value="all">All Statuses</option>
                  <option value="new">New</option>
                  <option value="in_review">In Review</option>
                  <option value="quoted">Quoted</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              <div className="bg-white border border-[#E6E0D3] overflow-hidden">
                {filteredEnquiries.length === 0 ? (
                  <div className="p-12 text-center text-sm text-[#5A5F66]">
                    {enquiries.length === 0
                      ? "No enquiries received yet. Submissions from the Contact and Free Estimate forms will appear here automatically."
                      : "No enquiries match your current search or filter."}
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-[#141517] text-white text-[10px] uppercase tracking-[0.2em]">
                        <tr>
                          <th className="px-5 py-3.5">Client</th>
                          <th className="px-5 py-3.5">Type &amp; Service</th>
                          <th className="px-5 py-3.5">Requirements</th>
                          <th className="px-5 py-3.5">Status</th>
                          <th className="px-5 py-3.5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#ECE8E0]">
                        {filteredEnquiries.map((enq) => (
                          <tr key={enq.id} className="hover:bg-[#FAF9F6]">
                            <td className="px-5 py-4 align-top">
                              <p className="font-semibold text-[#141517]">
                                {enq.name}
                              </p>
                              <p className="text-xs text-[#5A5F66]">{enq.phone}</p>
                              <p className="text-xs text-[#5A5F66]">{enq.email}</p>
                              <p className="text-[10px] text-[#8A8E94] mt-1">
                                {new Date(enq.createdAt).toLocaleString()}
                              </p>
                            </td>
                            <td className="px-5 py-4 align-top">
                              <span className="inline-block text-[10px] uppercase tracking-[0.16em] bg-[#EFECE5] px-2 py-0.5 mb-1">
                                {enq.type}
                              </span>
                              <p className="text-xs font-medium text-[#141517]">
                                {enq.service}
                              </p>
                              {enq.location && (
                                <p className="text-xs text-[#5A5F66]">
                                  Site: {enq.location}
                                </p>
                              )}
                            </td>
                            <td className="px-5 py-4 align-top max-w-sm">
                              <p className="text-xs text-[#3A3F47] leading-relaxed line-clamp-3">
                                {enq.message}
                              </p>
                            </td>
                            <td className="px-5 py-4 align-top">
                              <select
                                value={enq.status}
                                onChange={(e) =>
                                  updateEnquiryStatus(
                                    enq.id,
                                    e.target.value as EnquiryStatus
                                  )
                                }
                                className={`text-[11px] uppercase tracking-[0.12em] font-semibold px-2.5 py-1 border ${STATUS_BADGE[enq.status]}`}
                              >
                                <option value="new">New</option>
                                <option value="in_review">In Review</option>
                                <option value="quoted">Quoted</option>
                                <option value="closed">Closed</option>
                              </select>
                            </td>
                            <td className="px-5 py-4 align-top text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedEnquiry(enq);
                                  setEnquiryNotes(enq.notes || "");
                                }}
                                className="p-2 text-[#5A5F66] hover:text-[#141517] cursor-pointer"
                                title="View details & notes"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteEnquiry(enq.id)}
                                className="p-2 text-[#5A5F66] hover:text-red-600 cursor-pointer"
                                title="Delete enquiry"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* PROJECTS */}
          {activeTab === "projects" && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row gap-3 justify-between">
                <div className="flex flex-col sm:flex-row gap-3 flex-1">
                  <div className="relative flex-1 max-w-sm">
                    <Search className="w-4 h-4 text-[#7A7E85] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="search"
                      value={projectSearch}
                      onChange={(e) => setProjectSearch(e.target.value)}
                      placeholder="Search projects..."
                      className="w-full bg-white border border-[#E6E0D3] pl-9 pr-3 py-2 text-sm outline-none focus:border-[#141517]"
                    />
                  </div>
                  <select
                    value={projectCategoryFilter}
                    onChange={(e) => setProjectCategoryFilter(e.target.value)}
                    className="bg-white border border-[#E6E0D3] px-3 py-2 text-xs uppercase tracking-[0.12em]"
                  >
                    <option value="All">All Categories</option>
                    {PROJECT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setEditingProject({
                      title: "",
                      category: "Residential Brickwork",
                      location: "Park Ridge, QLD",
                      year: String(new Date().getFullYear()),
                      summary: "",
                      description: "",
                      scope: [],
                      featured: false,
                      imageUrl: "/images/project-residential.jpg",
                      gallery: [],
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 bg-[#141517] hover:bg-[#C59D3F] text-white hover:text-[#141517] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Project
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredProjects.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white border border-[#E6E0D3] flex flex-col"
                  >
                    <div className="aspect-[16/10] bg-[#141517] overflow-hidden relative">
                      <img
                        src={p.imageUrl}
                        alt={p.title}
                        className="w-full h-full object-cover"
                      />
                      {p.featured && (
                        <span className="absolute top-2 left-2 bg-[#C59D3F] text-[#141517] text-[10px] font-semibold uppercase tracking-[0.16em] px-2 py-0.5">
                          Featured
                        </span>
                      )}
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[#B48A2C]">
                          {p.category}
                        </p>
                        <h3 className="font-display text-xl text-[#141517]">
                          {p.title}
                        </h3>
                        <p className="text-xs text-[#5A5F66]">
                          {p.location} · {p.year}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 pt-3 border-t border-[#ECE8E0]">
                        <button
                          type="button"
                          onClick={() => setEditingProject(p)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 border border-[#E6E0D3] hover:border-[#141517] py-1.5 text-xs cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProject(p.id)}
                          className="px-3 py-1.5 border border-[#E6E0D3] hover:border-red-500 hover:text-red-600 cursor-pointer"
                          aria-label={`Delete ${p.title}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SERVICES */}
          {activeTab === "services" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((s) => (
                <div
                  key={s.id}
                  className="bg-white border border-[#E6E0D3] p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#B48A2C]">
                      Order {s.order} · {s.active ? "Active" : "Hidden"}
                    </p>
                    <h3 className="font-display text-2xl text-[#141517]">
                      {s.title}
                    </h3>
                    <p className="text-xs text-[#5A5F66] mt-1 leading-relaxed">
                      {s.shortDescription}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingService(s)}
                    className="shrink-0 inline-flex items-center gap-1.5 border border-[#E6E0D3] hover:border-[#141517] px-3 py-1.5 text-xs cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Edit
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* TESTIMONIALS */}
          {activeTab === "testimonials" && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#5A5F66]">
                  Only add verified client feedback approved for publication.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setEditingTestimonial({
                      clientName: "",
                      clientRole: "",
                      projectType: "Residential Construction",
                      quote: "",
                      published: true,
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 bg-[#141517] hover:bg-[#C59D3F] text-white hover:text-[#141517] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Testimonial
                </button>
              </div>

              {testimonials.length === 0 ? (
                <div className="bg-white border border-[#E6E0D3] p-10 text-center text-sm text-[#5A5F66]">
                  No testimonials published yet. Add verified reviews as
                  projects are handed over.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {testimonials.map((t) => (
                    <div
                      key={t.id}
                      className="bg-white border border-[#E6E0D3] p-5 space-y-3"
                    >
                      <p className="text-sm italic text-[#2C3036]">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                      <div className="flex items-center justify-between pt-3 border-t border-[#ECE8E0]">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.14em]">
                            {t.clientName}
                          </p>
                          <p className="text-[11px] text-[#5A5F66]">
                            {t.projectType} · {t.published ? "Published" : "Draft"}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingTestimonial(t)}
                            className="p-1.5 border border-[#E6E0D3] hover:border-[#141517] cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteTestimonial(t.id)}
                            className="p-1.5 border border-[#E6E0D3] hover:text-red-600 cursor-pointer"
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
          )}

          {/* SITE CONTENT */}
          {activeTab === "content" && content && (
            <form
              onSubmit={saveContent}
              className="bg-white border border-[#E6E0D3] p-6 sm:p-8 space-y-6 max-w-4xl"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#5A5F66] mb-1">
                    Hero Headline Line 1
                  </label>
                  <input
                    value={content.heroHeadlineLine1}
                    onChange={(e) =>
                      setContent({ ...content, heroHeadlineLine1: e.target.value })
                    }
                    className="w-full border border-[#E6E0D3] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#5A5F66] mb-1">
                    Hero Headline Line 2
                  </label>
                  <input
                    value={content.heroHeadlineLine2}
                    onChange={(e) =>
                      setContent({ ...content, heroHeadlineLine2: e.target.value })
                    }
                    className="w-full border border-[#E6E0D3] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#5A5F66] mb-1">
                    Phone Display
                  </label>
                  <input
                    value={content.phoneDisplay}
                    onChange={(e) =>
                      setContent({ ...content, phoneDisplay: e.target.value })
                    }
                    className="w-full border border-[#E6E0D3] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#5A5F66] mb-1">
                    WhatsApp Number (digits e.g. 61400000000)
                  </label>
                  <input
                    value={content.whatsappNumber}
                    onChange={(e) =>
                      setContent({ ...content, whatsappNumber: e.target.value })
                    }
                    className="w-full border border-[#E6E0D3] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#5A5F66] mb-1">
                    Contact Email
                  </label>
                  <input
                    value={content.email}
                    onChange={(e) =>
                      setContent({ ...content, email: e.target.value })
                    }
                    className="w-full border border-[#E6E0D3] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#5A5F66] mb-1">
                    Business Hours
                  </label>
                  <input
                    value={content.businessHours}
                    onChange={(e) =>
                      setContent({ ...content, businessHours: e.target.value })
                    }
                    className="w-full border border-[#E6E0D3] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#5A5F66] mb-1">
                  Hero Introduction
                </label>
                <textarea
                  rows={3}
                  value={content.heroIntro}
                  onChange={(e) =>
                    setContent({ ...content, heroIntro: e.target.value })
                  }
                  className="w-full border border-[#E6E0D3] px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#5A5F66] mb-1">
                  About Heading
                </label>
                <input
                  value={content.aboutHeading}
                  onChange={(e) =>
                    setContent({ ...content, aboutHeading: e.target.value })
                  }
                  className="w-full border border-[#E6E0D3] px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#5A5F66] mb-1">
                  About Body
                </label>
                <textarea
                  rows={4}
                  value={content.aboutBody}
                  onChange={(e) =>
                    setContent({ ...content, aboutBody: e.target.value })
                  }
                  className="w-full border border-[#E6E0D3] px-3 py-2 text-sm"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#141517] hover:bg-[#C59D3F] text-white hover:text-[#141517] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer"
              >
                <Save className="w-4 h-4" /> Save Website Content
              </button>
            </form>
          )}

          {/* SECURITY */}
          {activeTab === "security" && (
            <form
              onSubmit={handlePasswordChange}
              className="bg-white border border-[#E6E0D3] p-6 sm:p-8 space-y-5 max-w-lg"
            >
              <div>
                <h2 className="font-display text-2xl text-[#141517]">
                  Change Admin Password
                </h2>
                <p className="text-xs text-[#5A5F66] mt-1">
                  Update the password for <span className="font-semibold">{userEmail}</span>.
                </p>
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#5A5F66] mb-1">
                  Current Password *
                </label>
                <input
                  required
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full border border-[#E6E0D3] px-3 py-2.5 text-sm outline-none focus:border-[#141517]"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#5A5F66] mb-1">
                  New Password (min 8 characters) *
                </label>
                <input
                  required
                  minLength={8}
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full border border-[#E6E0D3] px-3 py-2.5 text-sm outline-none focus:border-[#141517]"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#5A5F66] mb-1">
                  Confirm New Password *
                </label>
                <input
                  required
                  minLength={8}
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full border border-[#E6E0D3] px-3 py-2.5 text-sm outline-none focus:border-[#141517]"
                />
              </div>
              <button
                type="submit"
                disabled={savingPassword}
                className="inline-flex items-center gap-2 bg-[#141517] hover:bg-[#C59D3F] text-white hover:text-[#141517] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer disabled:opacity-60"
              >
                <Lock className="w-4 h-4" />
                {savingPassword ? "Updating..." : "Update Password"}
              </button>
            </form>
          )}
        </main>
      </div>

      {/* ENQUIRY DETAIL MODAL */}
      {selectedEnquiry && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#141517]/80 flex items-center justify-center p-4"
          onClick={() => setSelectedEnquiry(null)}
        >
          <div
            className="w-full max-w-xl bg-[#FCFBF8] border border-[#E6E0D3] p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-[#E6E0D3] pb-3">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#B48A2C] font-semibold">
                  {selectedEnquiry.type} Enquiry
                </span>
                <h3 className="font-display text-3xl text-[#141517]">
                  {selectedEnquiry.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEnquiry(null)}
                aria-label="Close enquiry details"
                className="p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-white border border-[#E6E0D3] p-4">
              <div>
                <p className="text-[#7A7E85] uppercase tracking-[0.16em]">Phone</p>
                <a href={`tel:${selectedEnquiry.phone}`} className="font-medium underline">
                  {selectedEnquiry.phone}
                </a>
              </div>
              <div>
                <p className="text-[#7A7E85] uppercase tracking-[0.16em]">Email</p>
                <a href={`mailto:${selectedEnquiry.email}`} className="font-medium underline break-all">
                  {selectedEnquiry.email}
                </a>
              </div>
              <div>
                <p className="text-[#7A7E85] uppercase tracking-[0.16em]">Service</p>
                <p className="font-medium">{selectedEnquiry.service}</p>
              </div>
              {selectedEnquiry.location && (
                <div>
                  <p className="text-[#7A7E85] uppercase tracking-[0.16em]">Site Location</p>
                  <p className="font-medium">{selectedEnquiry.location}</p>
                </div>
              )}
              {selectedEnquiry.budgetRange && (
                <div>
                  <p className="text-[#7A7E85] uppercase tracking-[0.16em]">Estimated Scope</p>
                  <p className="font-medium">{selectedEnquiry.budgetRange}</p>
                </div>
              )}
              {selectedEnquiry.timeline && (
                <div>
                  <p className="text-[#7A7E85] uppercase tracking-[0.16em]">Target Start</p>
                  <p className="font-medium">{selectedEnquiry.timeline}</p>
                </div>
              )}
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1.5">
                Project Requirements
              </p>
              <p className="text-sm text-[#2C3036] bg-white border border-[#E6E0D3] p-4 leading-relaxed">
                {selectedEnquiry.message}
              </p>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1.5">
                Internal Admin Notes
              </label>
              <textarea
                rows={3}
                value={enquiryNotes}
                onChange={(e) => setEnquiryNotes(e.target.value)}
                placeholder="Add follow-up notes, quote references, or site visit dates..."
                className="w-full bg-white border border-[#E6E0D3] p-3 text-sm outline-none focus:border-[#141517]"
              />
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedEnquiry(null)}
                className="px-5 py-2.5 border border-[#E6E0D3] text-xs uppercase tracking-[0.16em] cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={saveEnquiryNotes}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#141517] hover:bg-[#C59D3F] text-white hover:text-[#141517] text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" /> Save Notes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PROJECT EDITOR MODAL */}
      {editingProject && (
        <div className="fixed inset-0 z-50 bg-[#141517]/80 flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={saveProject}
            className="w-full max-w-2xl bg-[#FCFBF8] border border-[#E6E0D3] p-6 sm:p-8 space-y-4 my-auto max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-[#E6E0D3] pb-3">
              <h3 className="font-display text-2xl">
                {editingProject.id ? "Edit Project" : "Add New Project"}
              </h3>
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                className="p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1">
                  Title *
                </label>
                <input
                  required
                  value={editingProject.title || ""}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, title: e.target.value })
                  }
                  className="w-full bg-white border border-[#E6E0D3] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1">
                  Category *
                </label>
                <select
                  value={editingProject.category || "Residential Construction"}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      category: e.target.value as ProjectCategory,
                    })
                  }
                  className="w-full bg-white border border-[#E6E0D3] px-3 py-2 text-sm"
                >
                  {PROJECT_CATEGORIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1">
                  Location
                </label>
                <input
                  value={editingProject.location || ""}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      location: e.target.value,
                    })
                  }
                  className="w-full bg-white border border-[#E6E0D3] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1">
                  Year
                </label>
                <input
                  value={editingProject.year || ""}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, year: e.target.value })
                  }
                  className="w-full bg-white border border-[#E6E0D3] px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1">
                Cover Image URL (or Upload)
              </label>
              <div className="flex gap-2">
                <input
                  value={editingProject.imageUrl || ""}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      imageUrl: e.target.value,
                    })
                  }
                  className="flex-1 bg-white border border-[#E6E0D3] px-3 py-2 text-sm"
                />
                <label className="inline-flex items-center gap-1.5 bg-[#141517] text-white px-3 py-2 text-xs cursor-pointer shrink-0">
                  <Upload className="w-3.5 h-3.5" />
                  {uploadingField === "cover" ? "..." : "Upload"}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const url = await handleImageUpload(file, "cover");
                      if (url) {
                        setEditingProject({ ...editingProject, imageUrl: url });
                      }
                    }}
                  />
                </label>
              </div>
              {editingProject.imageUrl && (
                <div className="mt-2 h-28 w-44 border border-[#E6E0D3] bg-[#141517] overflow-hidden">
                  <img
                    src={editingProject.imageUrl}
                    alt="Cover preview"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1">
                  Before Image (optional)
                </label>
                <div className="flex gap-1.5">
                  <input
                    value={editingProject.beforeImageUrl || ""}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        beforeImageUrl: e.target.value,
                      })
                    }
                    className="flex-1 bg-white border border-[#E6E0D3] px-2.5 py-2 text-xs min-w-0"
                  />
                  <label className="inline-flex items-center bg-[#141517] text-white px-2.5 py-2 text-xs cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const url = await handleImageUpload(file, "before");
                        if (url) {
                          setEditingProject({
                            ...editingProject,
                            beforeImageUrl: url,
                          });
                        }
                      }}
                    />
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1">
                  After Image (optional)
                </label>
                <div className="flex gap-1.5">
                  <input
                    value={editingProject.afterImageUrl || ""}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        afterImageUrl: e.target.value,
                      })
                    }
                    className="flex-1 bg-white border border-[#E6E0D3] px-2.5 py-2 text-xs min-w-0"
                  />
                  <label className="inline-flex items-center bg-[#141517] text-white px-2.5 py-2 text-xs cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const url = await handleImageUpload(file, "after");
                        if (url) {
                          setEditingProject({
                            ...editingProject,
                            afterImageUrl: url,
                          });
                        }
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1">
                Short Summary
              </label>
              <textarea
                rows={2}
                value={editingProject.summary || ""}
                onChange={(e) =>
                  setEditingProject({
                    ...editingProject,
                    summary: e.target.value,
                  })
                }
                className="w-full bg-white border border-[#E6E0D3] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1">
                Full Description
              </label>
              <textarea
                rows={3}
                value={editingProject.description || ""}
                onChange={(e) =>
                  setEditingProject({
                    ...editingProject,
                    description: e.target.value,
                  })
                }
                className="w-full bg-white border border-[#E6E0D3] px-3 py-2 text-sm"
              />
            </div>

            <label className="inline-flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={Boolean(editingProject.featured)}
                onChange={(e) =>
                  setEditingProject({
                    ...editingProject,
                    featured: e.target.checked,
                  })
                }
              />
              Feature on Homepage
            </label>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                className="px-5 py-2.5 border border-[#E6E0D3] text-xs uppercase tracking-[0.16em] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#141517] hover:bg-[#C59D3F] text-white hover:text-[#141517] text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
              >
                Save Project
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SERVICE EDITOR MODAL */}
      {editingService && (
        <div className="fixed inset-0 z-50 bg-[#141517]/80 flex items-center justify-center p-4">
          <form
            onSubmit={saveService}
            className="w-full max-w-xl bg-[#FCFBF8] border border-[#E6E0D3] p-6 sm:p-8 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#E6E0D3] pb-3">
              <h3 className="font-display text-2xl">Edit Service</h3>
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1">
                Title
              </label>
              <input
                required
                value={editingService.title || ""}
                onChange={(e) =>
                  setEditingService({ ...editingService, title: e.target.value })
                }
                className="w-full bg-white border border-[#E6E0D3] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1">
                Short Description
              </label>
              <textarea
                rows={2}
                value={editingService.shortDescription || ""}
                onChange={(e) =>
                  setEditingService({
                    ...editingService,
                    shortDescription: e.target.value,
                  })
                }
                className="w-full bg-white border border-[#E6E0D3] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1">
                Full Description
              </label>
              <textarea
                rows={3}
                value={editingService.description || ""}
                onChange={(e) =>
                  setEditingService({
                    ...editingService,
                    description: e.target.value,
                  })
                }
                className="w-full bg-white border border-[#E6E0D3] px-3 py-2 text-sm"
              />
            </div>
            <label className="inline-flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={editingService.active !== false}
                onChange={(e) =>
                  setEditingService({
                    ...editingService,
                    active: e.target.checked,
                  })
                }
              />
              Visible on public website
            </label>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="px-5 py-2.5 border border-[#E6E0D3] text-xs uppercase tracking-[0.16em] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#141517] hover:bg-[#C59D3F] text-white hover:text-[#141517] text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
              >
                Save Service
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TESTIMONIAL EDITOR MODAL */}
      {editingTestimonial && (
        <div className="fixed inset-0 z-50 bg-[#141517]/80 flex items-center justify-center p-4">
          <form
            onSubmit={saveTestimonial}
            className="w-full max-w-lg bg-[#FCFBF8] border border-[#E6E0D3] p-6 sm:p-8 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#E6E0D3] pb-3">
              <h3 className="font-display text-2xl">
                {editingTestimonial.id ? "Edit Testimonial" : "Add Testimonial"}
              </h3>
              <button
                type="button"
                onClick={() => setEditingTestimonial(null)}
                className="p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1">
                  Client Name *
                </label>
                <input
                  required
                  value={editingTestimonial.clientName || ""}
                  onChange={(e) =>
                    setEditingTestimonial({
                      ...editingTestimonial,
                      clientName: e.target.value,
                    })
                  }
                  className="w-full bg-white border border-[#E6E0D3] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1">
                  Project Type
                </label>
                <input
                  value={editingTestimonial.projectType || ""}
                  onChange={(e) =>
                    setEditingTestimonial({
                      ...editingTestimonial,
                      projectType: e.target.value,
                    })
                  }
                  className="w-full bg-white border border-[#E6E0D3] px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5A5F66] mb-1">
                Verified Client Quote *
              </label>
              <textarea
                required
                rows={4}
                value={editingTestimonial.quote || ""}
                onChange={(e) =>
                  setEditingTestimonial({
                    ...editingTestimonial,
                    quote: e.target.value,
                  })
                }
                className="w-full bg-white border border-[#E6E0D3] px-3 py-2 text-sm"
              />
            </div>
            <label className="inline-flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={editingTestimonial.published !== false}
                onChange={(e) =>
                  setEditingTestimonial({
                    ...editingTestimonial,
                    published: e.target.checked,
                  })
                }
              />
              Publish on public website
            </label>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditingTestimonial(null)}
                className="px-5 py-2.5 border border-[#E6E0D3] text-xs uppercase tracking-[0.16em] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#141517] hover:bg-[#C59D3F] text-white hover:text-[#141517] text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
              >
                Save Testimonial
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
