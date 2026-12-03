import React, { useState, useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import ServiceLayout from "../components/ServiceLayout.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import apiClient, { getApiErrorMessage } from "../api/client.js";
import { adminBlogCopy } from "../data/pageTranslations.js";
import "./Blog.css";

const STORAGE_KEY = "thejaigroup_uploaded_blogs";
const ADMIN_TOKEN_KEY = "thejaigroup_blog_admin_token";
const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB limit so Base64 payload fits inside MongoDB 16 MB doc limit

function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getFileExtension(fileName = "") {
  const parts = fileName.split(".");
  return parts.length > 1 ? parts.pop().toUpperCase() : "FILE";
}

function dataUrlToBlobUrl(dataUrl) {
  if (!dataUrl || !dataUrl.startsWith("data:")) return dataUrl || "";
  try {
    const [header, base64] = dataUrl.split(",");
    const mimeMatch = header.match(/data:(.*?);base64/);
    const mimeType = mimeMatch ? mimeMatch[1] : "application/octet-stream";
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    const blob = new Blob([bytes], { type: mimeType });
    return URL.createObjectURL(blob);
  } catch (err) {
    console.error("Failed to create Blob URL:", err);
    return dataUrl;
  }
}

export default function Blog() {
  const { t, locale } = useLanguage();
  const adminCopy = adminBlogCopy[locale] || adminBlogCopy.en;
  const fileInputRef = useRef(null);
  const attachmentInputRef = useRef(null);
  const jsonInputRef = useRef(null);

  const [adminToken, setAdminToken] = useState(() => {
    try {
      return sessionStorage.getItem(ADMIN_TOKEN_KEY) || "";
    } catch {
      return "";
    }
  });
  const isAdmin = Boolean(adminToken);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [adminError, setAdminError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  useEffect(() => {
    if (!adminToken) return;
    let cancelled = false;
    apiClient
      .get("/api/blogs/admin-verify", {
        headers: { "x-admin-token": adminToken },
      })
      .catch((err) => {
        if (!cancelled && err?.response?.status === 401) {
          setAdminToken("");
          sessionStorage.removeItem(ADMIN_TOKEN_KEY);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [adminToken]);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    if (!adminPassword.trim()) return;
    setIsLoggingIn(true);
    setAdminError("");
    try {
      const { data } = await apiClient.post("/api/blogs/admin-login", {
        password: adminPassword,
      });
      if (data?.token) {
        setAdminToken(data.token);
        sessionStorage.setItem(ADMIN_TOKEN_KEY, data.token);
        setAdminPassword("");
        setIsAdminModalOpen(false);
      }
    } catch (err) {
      setAdminError(getApiErrorMessage(err, "Invalid admin password or server unavailable."));
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleAdminLogout = () => {
    setAdminToken("");
    sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    setIsUploadModalOpen(false);
  };

  // Load cached posts first, then hydrate from backend MongoDB Atlas
  const [posts, setPosts] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          const exampleIds = new Set([
            "brazil-india-trade-corridor-2026",
            "cross-border-ma-latin-america",
            "pharmaceutical-nearshoring-mexico",
            "silicon-valley-emerging-market-capital",
          ]);
          return parsed.filter((p) => !exampleIds.has(p.id) && p.isUserUploaded);
        }
      }
    } catch (e) {
      console.error("Failed to load stored blog posts:", e);
    }
    return [];
  });

  useEffect(() => {
    let cancelled = false;
    apiClient
      .get("/api/blogs")
      .then(({ data }) => {
        if (!cancelled && Array.isArray(data)) {
          setPosts(data);
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
          } catch (err) {
            console.error("Error caching posts:", err);
          }
        }
      })
      .catch(() => {
        // Keep localStorage fallback if backend API is unavailable
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Filter & Search states
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedFormat, setSelectedFormat] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Modal states
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [activeModalTab, setActiveModalTab] = useState("write"); // 'write' | 'preview'
  const [selectedPostForReader, setSelectedPostForReader] = useState(null);
  const [isPublishing, setIsPublishing] = useState(false);

  // Blob URL for safe inline PDF viewing & opening
  const activeAttachmentBlobUrl = useMemo(() => {
    if (!selectedPostForReader?.attachment?.dataUrl) return "";
    return dataUrlToBlobUrl(selectedPostForReader.attachment.dataUrl);
  }, [selectedPostForReader]);

  useEffect(() => {
    return () => {
      if (activeAttachmentBlobUrl && activeAttachmentBlobUrl.startsWith("blob:")) {
        URL.revokeObjectURL(activeAttachmentBlobUrl);
      }
    };
  }, [activeAttachmentBlobUrl]);

  // Form State for new blog upload
  const [formState, setFormState] = useState({
    title: "",
    formatType: "post", // 'post' | 'pdf' | 'document'
    category: "Market Entry & Trade",
    author: "The Jai Group Advisory",
    authorRole: "Senior Practice Lead",
    readTime: "5 min read",
    summary: "",
    content: "",
    tags: "Market Entry, Brazil, India, Expansion",
    image: "",
    attachment: null,
    isUserUploaded: true,
  });

  // Save custom posts to localStorage
  const savePosts = (newPosts) => {
    setPosts(newPosts);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newPosts));
    } catch (err) {
      console.error("Error saving posts to localStorage:", err);
    }
  };

  // Derive unique categories from existing posts
  const categories = useMemo(() => {
    const set = new Set();
    posts.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return ["all", ...Array.from(set)];
  }, [posts]);

  // Filtered posts
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const postFormat = post.formatType || "post";
      const matchesFormat = selectedFormat === "all" || postFormat === selectedFormat;
      const matchesCategory =
        selectedCategory === "all" || post.category.toLowerCase() === selectedCategory.toLowerCase();
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q) ||
        (post.attachment?.fileName && post.attachment.fileName.toLowerCase().includes(q)) ||
        (post.tags && post.tags.some((t) => t.toLowerCase().includes(q)));
      return matchesFormat && matchesCategory && matchesSearch;
    });
  }, [posts, selectedFormat, selectedCategory, searchQuery]);

  // Handle local image file upload (converts to Base64)
  const handleImageFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid image file (JPEG, PNG, WebP).");
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      setFormState((prev) => ({
        ...prev,
        image: event.target?.result || "",
      }));
    };
    reader.readAsDataURL(file);
  };

  // Handle PDF or Document file upload
  const handleAttachmentFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_FILE_BYTES) {
      alert("File exceeds the 10 MB upload limit. Please select a smaller file.");
      e.target.value = "";
      return;
    }

    const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
    if (formState.formatType === "pdf" && !isPdf) {
      alert("Please select a valid .pdf file.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result || "";
      const baseName = file.name.replace(/\.[^/.]+$/, "").replace(/[_-]+/g, " ");
      const ext = getFileExtension(file.name);

      setFormState((prev) => ({
        ...prev,
        title: prev.title || baseName,
        readTime: isPdf ? `${ext} · ${formatBytes(file.size)}` : `${ext} · ${formatBytes(file.size)}`,
        attachment: {
          fileName: file.name,
          mimeType: file.type || (isPdf ? "application/pdf" : "application/octet-stream"),
          fileSize: file.size,
          dataUrl,
        },
      }));

      // If it's a plain-text or markdown document, also read its text so it can preview inline
      const lower = file.name.toLowerCase();
      if (lower.endsWith(".txt") || lower.endsWith(".md") || lower.endsWith(".csv")) {
        const textReader = new FileReader();
        textReader.onload = (textEvt) => {
          const textContent = textEvt.target?.result;
          if (typeof textContent === "string" && textContent.trim()) {
            setFormState((prev) => ({
              ...prev,
              content: prev.content || textContent,
            }));
          }
        };
        textReader.readAsText(file);
      }
    };
    reader.readAsDataURL(file);
  };

  // Auto-calculate read time for written article posts
  useEffect(() => {
    if (formState.formatType !== "post") return;
    const words = (formState.content || "").trim().split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    setFormState((prev) => ({
      ...prev,
      readTime: `${minutes} min read`,
    }));
  }, [formState.content, formState.formatType]);

  // Handle Publish Blog Post / PDF / Document
  const handlePublish = async (e) => {
    e.preventDefault();
    if (!formState.title.trim()) {
      alert("Please enter a title.");
      return;
    }
    if (!formState.summary.trim()) {
      alert("Please provide a brief executive summary.");
      return;
    }
    if (formState.formatType === "post" && !formState.content.trim()) {
      alert("Please write the article content.");
      return;
    }
    if ((formState.formatType === "pdf" || formState.formatType === "document") && !formState.attachment?.dataUrl) {
      alert(`Please upload a ${formState.formatType === "pdf" ? "PDF" : "document"} file.`);
      return;
    }

    const tagsArray = formState.tags
      ? formState.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : ["Advisory", "Global Growth"];

    const payload = {
      title: formState.title.trim(),
      formatType: formState.formatType,
      category: formState.category.trim() || "Strategy & Advisory",
      author: formState.author.trim() || "The Jai Group Advisory",
      authorRole: formState.authorRole.trim() || "Senior Advisor",
      authorInitials:
        formState.author
          .split(" ")
          .map((n) => n[0])
          .join("")
          .slice(0, 2)
          .toUpperCase() || "JG",
      readTime: formState.readTime || (formState.formatType === "pdf" ? "PDF" : formState.formatType === "document" ? "Document" : "5 min read"),
      date: new Date().toLocaleDateString(locale === "pt" ? "pt-BR" : locale === "es" ? "es-ES" : "en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      image: formState.image || "",
      summary: formState.summary.trim(),
      content: formState.content.trim(),
      attachment: formState.attachment || null,
      tags: tagsArray,
      isUserUploaded: true,
    };

    setIsPublishing(true);
    let savedPost = null;
    try {
      const { data } = await apiClient.post("/api/blogs", payload, {
        headers: { "x-admin-token": adminToken },
      });
      if (data) {
        savedPost = data;
      }
    } catch (err) {
      if (err?.response?.status === 401) {
        alert("Admin session expired. Please log in again.");
        handleAdminLogout();
        setIsAdminModalOpen(true);
        setIsPublishing(false);
        return;
      }
      console.warn("Saving locally; backend unavailable:", err);
      savedPost = { ...payload, id: "post-" + Date.now() };
    } finally {
      setIsPublishing(false);
    }
    if (!savedPost) return;

    const updated = [savedPost, ...posts];
    savePosts(updated);

    setFormState({
      title: "",
      formatType: "post",
      category: "Market Entry & Trade",
      author: "The Jai Group Advisory",
      authorRole: "Senior Practice Lead",
      readTime: "5 min read",
      summary: "",
      content: "",
      tags: "Market Entry, Brazil, India, Expansion",
      image: "",
      attachment: null,
      isUserUploaded: true,
    });
    setIsUploadModalOpen(false);
    setActiveModalTab("write");
  };

  // Export current form state as JSON
  const handleExportJson = () => {
    const dataToExport = {
      title: formState.title || "The Jai Group Strategic Briefing",
      formatType: formState.formatType,
      category: formState.category,
      author: formState.author,
      authorRole: formState.authorRole,
      readTime: formState.readTime,
      summary: formState.summary,
      content: formState.content,
      attachment: formState.attachment,
      tags: formState.tags,
      date: new Date().toISOString(),
      version: "1.1",
    };
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `thejaigroup-blog-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Import Blog Post from JSON File
  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result);
        setFormState((prev) => ({
          ...prev,
          title: json.title || prev.title,
          formatType: ["post", "pdf", "document"].includes(json.formatType) ? json.formatType : prev.formatType,
          category: json.category || prev.category,
          author: json.author || prev.author,
          authorRole: json.authorRole || prev.authorRole,
          summary: json.summary || prev.summary,
          content: json.content || prev.content,
          tags: Array.isArray(json.tags) ? json.tags.join(", ") : json.tags || prev.tags,
          readTime: json.readTime || prev.readTime,
          image: json.image || prev.image,
          attachment: json.attachment || prev.attachment,
        }));
        alert("Blog JSON imported successfully into form!");
      } catch (err) {
        alert("Failed to parse JSON file. Please verify the format.");
      }
    };
    reader.readAsText(file);
  };

  // Delete an uploaded post (Admin only)
  const handleDeletePost = async (id) => {
    if (!isAdmin) return;
    if (window.confirm(t("blog", "confirmDelete", "Are you sure you want to delete this post?"))) {
      if (/^[0-9a-fA-F]{24}$/.test(id)) {
        try {
          await apiClient.delete(`/api/blogs/${id}`, {
            headers: { "x-admin-token": adminToken },
          });
        } catch (err) {
          if (err?.response?.status === 401) {
            alert("Admin session expired. Please log in again.");
            handleAdminLogout();
            setIsAdminModalOpen(true);
            return;
          }
          console.warn("Could not delete post on backend:", err);
        }
      }
      const updated = posts.filter((p) => p.id !== id);
      savePosts(updated);
      if (selectedPostForReader?.id === id) {
        setSelectedPostForReader(null);
      }
    }
  };

  // Markdown renderer for article content
  const renderFormattedContent = (rawText) => {
    if (!rawText) return null;
    const blocks = rawText.split(/\n\n+/);

    return blocks.map((block, idx) => {
      const trimmed = block.trim();

      if (trimmed.startsWith("## ")) {
        return <h2 key={idx}>{trimmed.replace(/^##\s+/, "")}</h2>;
      }
      if (trimmed.startsWith("### ")) {
        return <h3 key={idx}>{trimmed.replace(/^###\s+/, "")}</h3>;
      }
      if (trimmed.startsWith("> ")) {
        return <blockquote key={idx}>{trimmed.replace(/^>\s+/, "")}</blockquote>;
      }
      if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        const items = trimmed.split(/\n/).map((line) => line.replace(/^[-*]\s+/, ""));
        return (
          <ul key={idx}>
            {items.map((item, itemIdx) => (
              <li key={itemIdx}>{item}</li>
            ))}
          </ul>
        );
      }
      if (/^\d+\.\s/.test(trimmed)) {
        const items = trimmed.split(/\n/).map((line) => line.replace(/^\d+\.\s+/, ""));
        return (
          <ol key={idx}>
            {items.map((item, itemIdx) => (
              <li key={itemIdx}>{item}</li>
            ))}
          </ol>
        );
      }

      return <p key={idx}>{trimmed}</p>;
    });
  };

  const getFormatLabel = (formatType) => {
    if (formatType === "pdf") return t("blog", "formatPdf", "PDF Report");
    if (formatType === "document") return t("blog", "formatDocument", "Document");
    return t("blog", "formatPost", "Article Post");
  };

  const getFormatIcon = (formatType) => {
    if (formatType === "pdf") return "📄";
    if (formatType === "document") return "📁";
    return "📝";
  };

  return (
    <ServiceLayout currentService="blog">
      <div className="blog-page">
        {/* Hero Section */}
        <section className="blog-hero">
          <div className="blog-hero-content">
            <nav className="blog-crumbs" aria-label="Breadcrumb">
              <Link to="/">{t("nav", "home", "Home")}</Link>
              <span className="sep">/</span>
              <span className="active">{t("nav", "blog", "Blog")}</span>
            </nav>

            <span className="blog-badge">
              <span style={{ fontSize: "14px" }}>✦</span> {t("blog", "badge", "Insights & Perspectives")}
            </span>

            <h1>{t("blog", "title", "The Jai Group Intelligence & Blog")}</h1>
            <p>
              {t(
                "blog",
                "subtitle",
                "Strategic playbooks, trade data, and actionable cross-border insights from our senior partners across the Americas and India."
              )}
            </p>

            <div className="blog-hero-actions">
              <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                {isAdmin ? (
                  <>
                    <button
                      type="button"
                      className="btn-upload-blog"
                      onClick={() => setIsUploadModalOpen(true)}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <path d="M12 5v14M5 12h14" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span>{t("blog", "uploadButton", "+ Upload New Blog")}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleAdminLogout}
                      style={{
                        padding: "11px 16px",
                        borderRadius: "8px",
                        border: "1px solid rgba(255,255,255,0.25)",
                        background: "rgba(255,255,255,0.08)",
                        color: "#fff",
                        fontSize: "13px",
                        fontWeight: "600",
                        cursor: "pointer",
                      }}
                    >
                      🔓 {adminCopy.adminActiveBadge} · {adminCopy.adminLogoutBtn}
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setAdminError("");
                      setIsAdminModalOpen(true);
                    }}
                    style={{
                      padding: "11px 18px",
                      borderRadius: "8px",
                      border: "1px solid rgba(255,255,255,0.28)",
                      background: "rgba(255,255,255,0.08)",
                      color: "#fff",
                      fontSize: "13.5px",
                      fontWeight: "600",
                      cursor: "pointer",
                    }}
                  >
                    🔒 {adminCopy.adminLoginBtn}
                  </button>
                )}
              </div>

              <div className="blog-search-wrap">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="text"
                  className="blog-search-input"
                  placeholder={t("blog", "searchPlaceholder", "Search articles by title, author, market, or keyword...")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Format & Category Filter Pills (shown when posts exist) */}
        {posts.length > 0 && (
          <div className="blog-filters-bar">
            <div className="blog-filters-content">
              {["all", "post", "pdf", "document"].map((fmt) => (
                <button
                  key={`fmt-${fmt}`}
                  type="button"
                  className={`filter-pill ${selectedFormat === fmt ? "active" : ""}`}
                  onClick={() => setSelectedFormat(fmt)}
                >
                  {fmt === "all" ? t("blog", "allFormats", "All Formats") : `${getFormatIcon(fmt)} ${getFormatLabel(fmt)}`}
                </button>
              ))}

              {categories.length > 1 && (
                <span style={{ width: "1px", height: "22px", background: "#dedcd5", flexShrink: 0 }} />
              )}

              {categories.length > 1 &&
                categories.map((cat) => {
                  const isActive = selectedCategory.toLowerCase() === cat.toLowerCase();
                  return (
                    <button
                      key={cat}
                      type="button"
                      className={`filter-pill ${isActive ? "active" : ""}`}
                      onClick={() => setSelectedCategory(cat)}
                    >
                      {cat === "all" ? t("blog", "allCategories", "All Articles") : cat}
                    </button>
                  );
                })}
            </div>
          </div>
        )}

        {/* Main Blog Grid */}
        <section className="blog-main-sec">
          {posts.length === 0 ? (
            <div className="blog-empty-state">
              <div
                style={{
                  width: "72px",
                  height: "72px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(250, 100, 38, 0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 20px",
                  border: "1px solid rgba(250, 100, 38, 0.25)",
                }}
              >
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fa6426" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="12" y1="18" x2="12" y2="12" />
                  <line x1="9" y1="15" x2="15" y2="15" />
                </svg>
              </div>
              <h3 style={{ fontSize: "22px", fontWeight: "700", color: "#1c1d22", marginBottom: "10px" }}>
                {adminCopy.emptyPublicTitle}
              </h3>
              <p style={{ fontSize: "15px", color: "#666", lineHeight: "1.6", maxWidth: "480px", margin: "0 auto 26px" }}>
                {isAdmin ? adminCopy.emptyAdminDesc : adminCopy.emptyPublicDesc}
              </p>
              {isAdmin && (
                <button
                  type="button"
                  className="btn-upload-blog"
                  onClick={() => setIsUploadModalOpen(true)}
                  style={{ margin: "0 auto" }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M12 5v14M5 12h14" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>{t("blog", "uploadButton", "+ Upload New Blog")}</span>
                </button>
              )}
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="blog-empty-state">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#fa6426" strokeWidth="1.8">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <h3>No publications found</h3>
              <p>{t("blog", "noResults", "No articles found matching your search. Try different keywords or browse all categories.")}</p>
              <button
                type="button"
                className="filter-pill active"
                style={{ marginTop: "16px" }}
                onClick={() => {
                  setSelectedCategory("all");
                  setSelectedFormat("all");
                  setSearchQuery("");
                }}
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="blog-grid">
              {filteredPosts.map((post) => {
                const formatType = post.formatType || "post";
                return (
                  <article key={post.id} className="blog-card">
                    <span className="user-post-badge">
                      {getFormatIcon(formatType)} {getFormatLabel(formatType)}
                    </span>

                    {post.image ? (
                      <div className="blog-card-media" onClick={() => setSelectedPostForReader(post)} style={{ cursor: "pointer" }}>
                        <img src={post.image} alt={post.title} className="blog-card-img" />
                        <span className="blog-card-category">{post.category}</span>
                        <span className="blog-card-readtime">{post.readTime}</span>
                      </div>
                    ) : (
                      <div
                        className="blog-card-media"
                        onClick={() => setSelectedPostForReader(post)}
                        style={{
                          cursor: "pointer",
                          background: "linear-gradient(135deg, #1c1d22 0%, #2f3039 100%)",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "6px",
                          padding: "16px",
                          textAlign: "center",
                        }}
                      >
                        <span style={{ fontSize: "38px", opacity: 0.9 }}>{getFormatIcon(formatType)}</span>
                        {post.attachment?.fileName && (
                          <span style={{ fontSize: "12px", color: "#d1d3db", maxWidth: "90%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                            {post.attachment.fileName}
                          </span>
                        )}
                        <span className="blog-card-category">{post.category}</span>
                        <span className="blog-card-readtime">{post.readTime}</span>
                      </div>
                    )}

                    <div className="blog-card-body">
                      <span className="blog-card-date">{post.date}</span>
                      <h3 className="blog-card-title" onClick={() => setSelectedPostForReader(post)}>
                        {post.title}
                      </h3>
                      <p className="blog-card-summary">{post.summary}</p>

                      {post.tags && post.tags.length > 0 && (
                        <div className="blog-card-tags">
                          {post.tags.slice(0, 4).map((tag, tIdx) => (
                            <span key={tIdx} className="tag-badge">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="blog-card-author-row">
                        <div className="author-info">
                          <div className="author-avatar">{post.authorInitials || "JG"}</div>
                          <div className="author-names">
                            <span className="author-name">{post.author}</span>
                            <span className="author-role">{post.authorRole}</span>
                          </div>
                        </div>

                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          {isAdmin && (
                            <button
                              type="button"
                              className="btn-delete-post"
                              title={adminCopy.deleteBtn}
                              onClick={() => handleDeletePost(post.id)}
                            >
                              {adminCopy.deleteBtn}
                            </button>
                          )}
                          <button
                            type="button"
                            className="btn-read-link"
                            onClick={() => setSelectedPostForReader(post)}
                          >
                            <span>
                              {formatType === "pdf"
                                ? t("blog", "viewPdf", "Open PDF")
                                : formatType === "document"
                                ? t("blog", "downloadFile", "View / Download")
                                : t("blog", "readArticle", "Read")}
                            </span>
                            <span aria-hidden="true">→</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Upload Modal ("New Blog Uploadable Format": Post, PDF, or Document - Admin only) */}
        {isAdmin && isUploadModalOpen && (
          <div className="blog-modal-overlay" onClick={() => setIsUploadModalOpen(false)}>
            <div className="blog-modal-container" onClick={(e) => e.stopPropagation()}>
              <div className="blog-modal-header">
                <div>
                  <h2>{t("blog", "modalTitle", "Upload / Publish New Blog Post")}</h2>
                  <p>{t("blog", "modalSubtitle", "Add a new perspective, case study, PDF report, or document to The Jai Group knowledge hub.")}</p>
                </div>
                <button
                  type="button"
                  className="btn-close-modal"
                  onClick={() => setIsUploadModalOpen(false)}
                  aria-label="Close modal"
                >
                  ✕
                </button>
              </div>

              <div className="blog-modal-tabs">
                <button
                  type="button"
                  className={`modal-tab-btn ${activeModalTab === "write" ? "active" : ""}`}
                  onClick={() => setActiveModalTab("write")}
                >
                  {t("blog", "tabWrite", "Write & Details")}
                </button>
                <button
                  type="button"
                  className={`modal-tab-btn ${activeModalTab === "preview" ? "active" : ""}`}
                  onClick={() => setActiveModalTab("preview")}
                >
                  {t("blog", "tabPreview", "Live Preview")}
                </button>
              </div>

              {activeModalTab === "write" ? (
                <form className="blog-modal-body" onSubmit={handlePublish}>
                  {/* Publication Format Selector */}
                  <div className="form-group">
                    <label>{t("blog", "fieldFormat", "Publication Format *")}</label>
                    <div className="format-selector-grid">
                      {[
                        { key: "post", icon: "📝", label: t("blog", "formatPost", "Article Post"), desc: "Write / Markdown text" },
                        { key: "pdf", icon: "📄", label: t("blog", "formatPdf", "PDF Report"), desc: "Upload & view .pdf" },
                        { key: "document", icon: "📁", label: t("blog", "formatDocument", "Document"), desc: "DOCX, PPTX, TXT, XLS" },
                      ].map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          className={`format-option-btn ${formState.formatType === opt.key ? "active" : ""}`}
                          onClick={() =>
                            setFormState((prev) => ({
                              ...prev,
                              formatType: opt.key,
                              attachment: opt.key === "post" ? null : prev.attachment,
                            }))
                          }
                        >
                          <span className="format-option-icon">{opt.icon}</span>
                          <span className="format-option-text">
                            <strong>{opt.label}</strong>
                            <span>{opt.desc}</span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* PDF or Document Upload Zone */}
                  {(formState.formatType === "pdf" || formState.formatType === "document") && (
                    <div className="form-group">
                      <label>
                        {formState.formatType === "pdf" ? "Upload PDF File *" : "Upload Document File *"}
                      </label>
                      <div className="image-upload-zone" onClick={() => attachmentInputRef.current?.click()}>
                        <input
                          type="file"
                          ref={attachmentInputRef}
                          accept={
                            formState.formatType === "pdf"
                              ? ".pdf,application/pdf"
                              : ".doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.md,.csv,.rtf,.odt"
                          }
                          style={{ display: "none" }}
                          onChange={handleAttachmentFileUpload}
                        />
                        <span style={{ fontSize: "28px", display: "block", marginBottom: "6px" }}>
                          {formState.formatType === "pdf" ? "📄" : "📁"}
                        </span>
                        <p style={{ margin: "0 0 4px", fontSize: "13.5px", fontWeight: "600", color: "#333" }}>
                          {formState.formatType === "pdf"
                            ? t("blog", "uploadPdfFile", "Click to upload a PDF file (.pdf, max 10 MB)")
                            : t("blog", "uploadDocFile", "Click to upload a document (.doc, .docx, .ppt, .pptx, .xls, .xlsx, .txt, .md, max 10 MB)")}
                        </p>
                        <p style={{ margin: 0, fontSize: "12px", color: "#888" }}>
                          {formState.formatType === "pdf"
                            ? "Supports inline PDF preview & download"
                            : "Supports document download and inline preview for text/markdown"}
                        </p>
                      </div>

                      {formState.attachment && (
                        <div className="attachment-card">
                          <div className="attachment-card-info">
                            <span className="attachment-file-badge">
                              {getFileExtension(formState.attachment.fileName)}
                            </span>
                            <div className="attachment-file-meta">
                              <span className="attachment-file-name">{formState.attachment.fileName}</span>
                              <span className="attachment-file-size">{formatBytes(formState.attachment.fileSize)}</span>
                            </div>
                          </div>
                          <button
                            type="button"
                            className="btn-delete-post"
                            onClick={() => setFormState((prev) => ({ ...prev, attachment: null }))}
                          >
                            Remove
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="form-group">
                    <label>{t("blog", "fieldTitle", "Post Title *")}</label>
                    <input
                      type="text"
                      className="form-input"
                      required
                      placeholder={t("blog", "fieldTitlePlaceholder", "e.g., Expanding from India to Brazil: 5 Critical Regulatory Lessons")}
                      value={formState.title}
                      onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                    />
                  </div>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label>{t("blog", "fieldCategory", "Category / Track *")}</label>
                      <select
                        className="form-select"
                        value={formState.category}
                        onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                      >
                        <option value="Market Entry & Trade">Market Entry & Trade</option>
                        <option value="Cross-Border M&A">Cross-Border M&A</option>
                        <option value="India - Latin America Corridor">India - Latin America Corridor</option>
                        <option value="Healthcare & Life Sciences">Healthcare & Life Sciences</option>
                        <option value="Technology & Venture">Technology & Venture</option>
                        <option value="Contract Management">Contract Management</option>
                        <option value="Regulatory & Tax Advisory">Regulatory & Tax Advisory</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>{t("blog", "fieldAuthor", "Author Name & Title *")}</label>
                      <input
                        type="text"
                        className="form-input"
                        required
                        placeholder={t("blog", "fieldAuthorPlaceholder", "e.g., Giancarlo Oliveira — Sócio Brasil")}
                        value={formState.author}
                        onChange={(e) => setFormState({ ...formState, author: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* Featured Cover Image */}
                  <div className="form-group">
                    <label>{t("blog", "fieldImage", "Featured Cover Image")}</label>
                    <div className="image-upload-zone" onClick={() => fileInputRef.current?.click()}>
                      <input
                        type="file"
                        ref={fileInputRef}
                        accept="image/*"
                        style={{ display: "none" }}
                        onChange={handleImageFileUpload}
                      />
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fa6426" strokeWidth="1.8" style={{ margin: "0 auto 8px" }}>
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <polyline points="21 15 16 10 5 21" />
                      </svg>
                      <p style={{ margin: "0 0 4px", fontSize: "13.5px", fontWeight: "600", color: "#333" }}>
                        {t("blog", "uploadImageFile", "Click to upload an image from your device")}
                      </p>
                      <p style={{ margin: 0, fontSize: "12px", color: "#888" }}>Supports PNG, JPG, WebP</p>
                    </div>

                    {formState.image && (
                      <div className="image-preview-box">
                        <img src={formState.image} alt="Cover Preview" />
                        <button
                          type="button"
                          className="btn-remove-img"
                          onClick={() => setFormState({ ...formState, image: "" })}
                          title="Remove image"
                        >
                          ✕
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="form-group">
                    <label>{t("blog", "fieldSummary", "Summary / Executive Excerpt *")}</label>
                    <textarea
                      rows="2"
                      className="form-textarea"
                      required
                      placeholder={t("blog", "fieldSummaryPlaceholder", "Provide a 1-2 sentence overview for the card preview...")}
                      value={formState.summary}
                      onChange={(e) => setFormState({ ...formState, summary: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>
                      {formState.formatType === "post"
                        ? t("blog", "fieldContent", "Full Article Content (Markdown / Formatted) *")
                        : t("blog", "optionalNotes", "Executive Notes / Commentary (Optional)")}
                      {formState.formatType === "post" && (
                        <span style={{ fontSize: "12px", fontWeight: "400", color: "#888", marginLeft: "8px" }}>
                          ({formState.readTime} auto-calculated)
                        </span>
                      )}
                    </label>
                    <textarea
                      rows={formState.formatType === "post" ? 8 : 4}
                      className="form-textarea"
                      required={formState.formatType === "post"}
                      placeholder={t(
                        "blog",
                        "fieldContentPlaceholder",
                        "Write the article body or executive notes here. Supports ## Headings, bullet points, quotes, and paragraphs..."
                      )}
                      value={formState.content}
                      onChange={(e) => setFormState({ ...formState, content: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>{t("blog", "fieldTags", "Tags (comma-separated)")}</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder={t("blog", "fieldTagsPlaceholder", "e.g., Brazil, India, Market Entry, Tariffs, Agrotech")}
                      value={formState.tags}
                      onChange={(e) => setFormState({ ...formState, tags: e.target.value })}
                    />
                  </div>

                  <div className="blog-modal-footer">
                    <div className="modal-footer-left">
                      <button type="button" className="btn-sec-json" onClick={handleExportJson}>
                        📥 {t("blog", "btnExportJson", "Export as JSON")}
                      </button>
                      <button
                        type="button"
                        className="btn-sec-json"
                        onClick={() => jsonInputRef.current?.click()}
                      >
                        📤 {t("blog", "btnImportJson", "Import from JSON")}
                      </button>
                      <input
                        type="file"
                        ref={jsonInputRef}
                        accept=".json"
                        style={{ display: "none" }}
                        onChange={handleImportJson}
                      />
                    </div>

                    <div className="modal-footer-right">
                      <button
                        type="button"
                        className="btn-cancel"
                        onClick={() => setIsUploadModalOpen(false)}
                      >
                        {t("blog", "btnCancel", "Cancel")}
                      </button>
                      <button type="submit" className="btn-publish" disabled={isPublishing}>
                        {isPublishing ? "Publishing..." : t("blog", "btnPublish", "Publish Blog Post")}
                      </button>
                    </div>
                  </div>
                </form>
              ) : (
                <div className="blog-modal-body">
                  <div style={{ maxWidth: "600px", margin: "0 auto 30px" }}>
                    <p style={{ fontSize: "12.5px", color: "#888", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "700" }}>
                      Card Preview:
                    </p>
                    <div className="blog-card" style={{ maxWidth: "420px" }}>
                      <span className="user-post-badge">
                        {getFormatIcon(formState.formatType)} {getFormatLabel(formState.formatType)}
                      </span>
                      <div className="blog-card-media">
                        {formState.image ? (
                          <img src={formState.image} alt="Preview" className="blog-card-img" />
                        ) : (
                          <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#222" }}>
                            <span style={{ fontSize: "36px" }}>{getFormatIcon(formState.formatType)}</span>
                          </div>
                        )}
                        <span className="blog-card-category">{formState.category}</span>
                        <span className="blog-card-readtime">{formState.readTime}</span>
                      </div>
                      <div className="blog-card-body">
                        <span className="blog-card-date">Today</span>
                        <h3 className="blog-card-title">{formState.title || "Untitled Publication"}</h3>
                        <p className="blog-card-summary">
                          {formState.summary || "Summary excerpt will appear here..."}
                        </p>
                        <div className="blog-card-author-row">
                          <div className="author-info">
                            <div className="author-avatar">JG</div>
                            <div className="author-names">
                              <span className="author-name">{formState.author || "The Jai Group Advisory"}</span>
                              <span className="author-role">{formState.authorRole || "Senior Practice Lead"}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {formState.attachment && (
                    <div className="attachment-card" style={{ marginBottom: "24px" }}>
                      <div className="attachment-card-info">
                        <span className="attachment-file-badge">
                          {getFileExtension(formState.attachment.fileName)}
                        </span>
                        <div className="attachment-file-meta">
                          <span className="attachment-file-name">{formState.attachment.fileName}</span>
                          <span className="attachment-file-size">{formatBytes(formState.attachment.fileSize)}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div style={{ borderTop: "1px solid #eee", paddingTop: "24px" }}>
                    <p style={{ fontSize: "12.5px", color: "#888", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "700" }}>
                      Content / Notes Preview:
                    </p>
                    <div className="reader-body">
                      {formState.content ? (
                        renderFormattedContent(formState.content)
                      ) : (
                        <p style={{ fontStyle: "italic", color: "#999" }}>
                          {formState.formatType === "post"
                            ? "Content will be formatted here..."
                            : "No additional notes provided — the uploaded file will be displayed/downloadable in the reader."}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="blog-modal-footer" style={{ marginTop: "24px", padding: "16px 0 0" }}>
                    <button
                      type="button"
                      className="btn-sec-json"
                      onClick={() => setActiveModalTab("write")}
                    >
                      ← Back to Edit
                    </button>
                    <button type="button" className="btn-publish" onClick={handlePublish} disabled={isPublishing}>
                      {isPublishing ? "Publishing..." : t("blog", "btnPublish", "Publish Blog Post")}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Full Article / PDF / Document Reader Modal */}
        {selectedPostForReader && (
          <div className="reader-modal-overlay" onClick={() => setSelectedPostForReader(null)}>
            <div className="reader-modal-container" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="btn-close-modal"
                style={{ position: "absolute", top: "16px", right: "16px", zIndex: 10, background: "rgba(0,0,0,0.6)", color: "#fff" }}
                onClick={() => setSelectedPostForReader(null)}
              >
                ✕
              </button>

              {selectedPostForReader.image ? (
                <img src={selectedPostForReader.image} alt={selectedPostForReader.title} className="reader-hero-img" />
              ) : (
                <div style={{ height: "200px", background: "linear-gradient(135deg, #1c1d22 0%, #2f3039 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: "52px" }}>{getFormatIcon(selectedPostForReader.formatType || "post")}</span>
                </div>
              )}

              <div className="reader-content-wrap">
                <div className="reader-meta-bar">
                  <span className="reader-category">
                    {getFormatIcon(selectedPostForReader.formatType || "post")}{" "}
                    {getFormatLabel(selectedPostForReader.formatType || "post")}
                  </span>
                  <span className="reader-category">{selectedPostForReader.category}</span>
                  <span className="reader-readtime">⏱ {selectedPostForReader.readTime}</span>
                  <span style={{ color: "#aaa" }}>•</span>
                  <span className="reader-readtime">{selectedPostForReader.date}</span>
                </div>

                <h1 className="reader-title">{selectedPostForReader.title}</h1>

                <div className="reader-author-box">
                  <div className="reader-author-details">
                    <div className="author-avatar" style={{ width: "42px", height: "42px", fontSize: "15px" }}>
                      {selectedPostForReader.authorInitials || "JG"}
                    </div>
                    <div className="author-names">
                      <span className="author-name" style={{ fontSize: "15px" }}>
                        {selectedPostForReader.author}
                      </span>
                      <span className="author-role">{selectedPostForReader.authorRole}</span>
                    </div>
                  </div>

                  <div className="reader-share-row">
                    <span style={{ fontSize: "12.5px", color: "#777" }}>
                      {t("blog", "shareArticle", "Share:")}
                    </span>
                    <button
                      type="button"
                      className="btn-share"
                      onClick={() => {
                        navigator.clipboard?.writeText(window.location.href);
                        alert(t("blog", "linkCopied", "Link copied to clipboard!"));
                      }}
                    >
                      Copy Link
                    </button>
                  </div>
                </div>

                {/* Attached PDF or Document Actions + Inline PDF Viewer */}
                {selectedPostForReader.attachment?.dataUrl && (
                  <div style={{ marginBottom: "28px" }}>
                    <div className="attachment-card">
                      <div className="attachment-card-info">
                        <span className="attachment-file-badge">
                          {getFileExtension(selectedPostForReader.attachment.fileName)}
                        </span>
                        <div className="attachment-file-meta">
                          <span className="attachment-file-name">
                            {selectedPostForReader.attachment.fileName}
                          </span>
                          <span className="attachment-file-size">
                            {formatBytes(selectedPostForReader.attachment.fileSize)}
                          </span>
                        </div>
                      </div>

                      <div className="attachment-actions">
                        {selectedPostForReader.formatType === "pdf" && activeAttachmentBlobUrl && (
                          <a
                            href={activeAttachmentBlobUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-attachment-secondary"
                          >
                            {t("blog", "openNewTab", "Open in New Tab")}
                          </a>
                        )}
                        <a
                          href={activeAttachmentBlobUrl || selectedPostForReader.attachment.dataUrl}
                          download={selectedPostForReader.attachment.fileName || "document"}
                          className="btn-attachment-primary"
                        >
                          ⬇ {t("blog", "downloadFile", "Download File")}
                        </a>
                      </div>
                    </div>

                    {selectedPostForReader.formatType === "pdf" && activeAttachmentBlobUrl && (
                      <div className="pdf-viewer-wrap">
                        <iframe
                          src={activeAttachmentBlobUrl}
                          title={selectedPostForReader.title}
                          className="pdf-viewer-frame"
                        />
                      </div>
                    )}
                  </div>
                )}

                {/* Summary & Written Body / Notes */}
                {selectedPostForReader.summary && (
                  <p style={{ fontSize: "17px", fontWeight: "500", color: "#444", lineHeight: "1.7", marginBottom: "24px" }}>
                    {selectedPostForReader.summary}
                  </p>
                )}

                {selectedPostForReader.content && (
                  <div className="reader-body">
                    {renderFormattedContent(selectedPostForReader.content)}
                  </div>
                )}

                <div className="reader-footer">
                  <button
                    type="button"
                    className="filter-pill active"
                    onClick={() => setSelectedPostForReader(null)}
                  >
                    {t("blog", "backToBlog", "← Back to All Articles")}
                  </button>

                  {selectedPostForReader.tags && (
                    <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                      {selectedPostForReader.tags.map((tag, idx) => (
                        <span key={idx} className="tag-badge">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Admin Login Modal */}
        {isAdminModalOpen && (
          <div className="blog-modal-overlay" onClick={() => setIsAdminModalOpen(false)}>
            <div className="blog-modal-container" style={{ maxWidth: "440px" }} onClick={(e) => e.stopPropagation()}>
              <div className="blog-modal-header">
                <div>
                  <h2>🔒 {adminCopy.adminModalTitle}</h2>
                  <p>{adminCopy.adminModalSub}</p>
                </div>
                <button
                  type="button"
                  className="btn-close-modal"
                  onClick={() => setIsAdminModalOpen(false)}
                  aria-label="Close modal"
                >
                  ✕
                </button>
              </div>
              <form className="blog-modal-body" onSubmit={handleAdminLogin}>
                <div className="form-group">
                  <label htmlFor="blogAdminPassword">{adminCopy.adminPasswordLabel}</label>
                  <input
                    id="blogAdminPassword"
                    type="password"
                    className="form-input"
                    required
                    autoFocus
                    placeholder={adminCopy.adminPasswordPlaceholder}
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                  />
                </div>
                {adminError && (
                  <p role="alert" style={{ color: "#c0392b", fontSize: "13.5px", margin: "0 0 14px" }}>
                    {adminError}
                  </p>
                )}
                <div className="blog-modal-footer" style={{ padding: "14px 0 0", borderTop: "1px solid #ebe9e3" }}>
                  <button type="button" className="btn-cancel" onClick={() => setIsAdminModalOpen(false)}>
                    {t("blog", "btnCancel", "Cancel")}
                  </button>
                  <button type="submit" className="btn-publish" disabled={isLoggingIn}>
                    {isLoggingIn ? adminCopy.adminVerifying : adminCopy.adminSignIn}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </ServiceLayout>
  );
}
