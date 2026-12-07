import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import ServiceLayout from "../components/ServiceLayout.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import apiClient, { getApiErrorMessage } from "../api/client.js";
import { adminBlogCopy } from "../data/pageTranslations.js";
import "./Blog.css";

const STORAGE_KEY = "thejaigroup_uploaded_blogs";
const ADMIN_TOKEN_KEY = "thejaigroup_blog_admin_token";
const MAX_FILE_BYTES = 10 * 1024 * 1024;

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

export default function Admin() {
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

  const [adminPassword, setAdminPassword] = useState("");
  const [adminError, setAdminError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [activeAdminTab, setActiveAdminTab] = useState("publish"); // 'publish' | 'manage' | 'inquiries' | 'newsletter'
  const [activeEditorTab, setActiveEditorTab] = useState("write"); // 'write' | 'preview'
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishSuccess, setPublishSuccess] = useState("");

  const [posts, setPosts] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [subscribers, setSubscribers] = useState([]);

  const [formState, setFormState] = useState({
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

  const [apiUnavailable, setApiUnavailable] = useState(false);

  useEffect(() => {
    if (!adminToken || adminToken === "local-admin-mode") return;
    let cancelled = false;
    apiClient
      .get("/tjg/blogs/admin-verify", {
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

  const loadAdminData = async () => {
    try {
      const authHeaders = adminToken ? { headers: { "x-admin-token": adminToken } } : {};
      const [blogsRes, contactRes, newsletterRes] = await Promise.allSettled([
        apiClient.get("/tjg/blogs"),
        apiClient.get("/tjg/contact", authHeaders),
        apiClient.get("/tjg/newsletter", authHeaders),
      ]);
      if (blogsRes.status === "fulfilled" && Array.isArray(blogsRes.value.data)) {
        setPosts(blogsRes.value.data);
        setApiUnavailable(false);
      } else {
        setApiUnavailable(true);
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) setPosts(parsed);
        }
      }
      if (contactRes.status === "fulfilled" && Array.isArray(contactRes.value.data)) {
        setInquiries(contactRes.value.data);
      }
      if (newsletterRes.status === "fulfilled" && Array.isArray(newsletterRes.value.data)) {
        setSubscribers(newsletterRes.value.data);
      }
    } catch (err) {
      console.warn("Error loading admin data:", err);
      setApiUnavailable(true);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      loadAdminData();
    }
  }, [isAdmin]);

  useEffect(() => {
    if (formState.formatType !== "post") return;
    const words = (formState.content || "").trim().split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    setFormState((prev) => ({
      ...prev,
      readTime: `${minutes} min read`,
    }));
  }, [formState.content, formState.formatType]);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    if (!adminPassword.trim()) return;
    setIsLoggingIn(true);
    setAdminError("");
    const expectedLocal = import.meta.env.VITE_BLOG_ADMIN_PASSWORD;
    try {
      const { data } = await apiClient.post("/tjg/blogs/admin-login", {
        password: adminPassword,
      });
      if (data?.token) {
        setApiUnavailable(false);
        setAdminToken(data.token);
        sessionStorage.setItem(ADMIN_TOKEN_KEY, data.token);
        setAdminPassword("");
      } else if (expectedLocal && adminPassword === expectedLocal) {
        setApiUnavailable(true);
        setAdminToken("local-admin-mode");
        sessionStorage.setItem(ADMIN_TOKEN_KEY, "local-admin-mode");
        setAdminPassword("");
      } else {
        setAdminError("Invalid admin password.");
      }
    } catch (err) {
      const status = err?.response?.status;
      if (status === 401) {
        setAdminError(getApiErrorMessage(err, "Invalid admin password."));
      } else if (expectedLocal && adminPassword === expectedLocal) {
        // Allow local admin mode when no remote API is available.
        setApiUnavailable(true);
        setAdminToken("local-admin-mode");
        sessionStorage.setItem(ADMIN_TOKEN_KEY, "local-admin-mode");
        setAdminPassword("");
      } else {
        setAdminError("Invalid admin password.");
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleAdminLogout = () => {
    setAdminToken("");
    sessionStorage.removeItem(ADMIN_TOKEN_KEY);
  };

  const handleImageFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid image file (JPEG, PNG, WebP).");
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      setFormState((prev) => ({ ...prev, image: event.target?.result || "" }));
    };
    reader.readAsDataURL(file);
  };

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
        readTime: `${ext} · ${formatBytes(file.size)}`,
        attachment: {
          fileName: file.name,
          mimeType: file.type || (isPdf ? "application/pdf" : "application/octet-stream"),
          fileSize: file.size,
          dataUrl,
        },
      }));
      const lower = file.name.toLowerCase();
      if (lower.endsWith(".txt") || lower.endsWith(".md") || lower.endsWith(".csv")) {
        const textReader = new FileReader();
        textReader.onload = (textEvt) => {
          const textContent = textEvt.target?.result;
          if (typeof textContent === "string" && textContent.trim()) {
            setFormState((prev) => ({ ...prev, content: prev.content || textContent }));
          }
        };
        textReader.readAsText(file);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePublish = async (e) => {
    e.preventDefault();
    setPublishSuccess("");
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
          .map((tItem) => tItem.trim())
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
      readTime:
        formState.readTime ||
        (formState.formatType === "pdf" ? "PDF" : formState.formatType === "document" ? "Document" : "5 min read"),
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
      const { data } = await apiClient.post("/tjg/blogs", payload, {
        headers: { "x-admin-token": adminToken },
      });
      savedPost = data;
    } catch (err) {
      if (err?.response?.status === 401) {
        alert("Admin session expired. Please log in again.");
        handleAdminLogout();
        setIsPublishing(false);
        return;
      }
      console.warn("Saving locally; remote API unavailable:", err);
      savedPost = { ...payload, id: "post-" + Date.now() };
    } finally {
      setIsPublishing(false);
    }

    if (!savedPost) return;

    const updated = [savedPost, ...posts];
    setPosts(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (err) {
      console.error("Error caching posts:", err);
    }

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
    setActiveEditorTab("write");
    setPublishSuccess(t("blog", "postPublishedSuccess", "Published successfully! It is now live on the Blog page."));
  };

  const handleDeletePost = async (id) => {
    if (!window.confirm(t("blog", "confirmDelete", "Are you sure you want to delete this post?"))) return;
    if (/^[0-9a-fA-F]{24}$/.test(id)) {
      try {
        await apiClient.delete(`/tjg/blogs/${id}`, {
          headers: { "x-admin-token": adminToken },
        });
      } catch (err) {
        if (err?.response?.status === 401) {
          alert("Admin session expired. Please log in again.");
          handleAdminLogout();
          return;
        }
        console.warn("Could not delete post on remote API:", err);
      }
    }
    const updated = posts.filter((p) => p.id !== id);
    setPosts(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (err) {
      console.error("Error updating cache:", err);
    }
  };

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
      } catch {
        alert("Failed to parse JSON file. Please verify the format.");
      }
    };
    reader.readAsText(file);
  };

  const renderFormattedContent = (rawText) => {
    if (!rawText) return null;
    return rawText.split(/\n\n+/).map((block, idx) => {
      const trimmed = block.trim();
      if (trimmed.startsWith("## ")) return <h2 key={idx}>{trimmed.replace(/^##\s+/, "")}</h2>;
      if (trimmed.startsWith("### ")) return <h3 key={idx}>{trimmed.replace(/^###\s+/, "")}</h3>;
      if (trimmed.startsWith("> ")) return <blockquote key={idx}>{trimmed.replace(/^>\s+/, "")}</blockquote>;
      if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        return (
          <ul key={idx}>
            {trimmed.split(/\n/).map((line, i) => (
              <li key={i}>{line.replace(/^[-*]\s+/, "")}</li>
            ))}
          </ul>
        );
      }
      return <p key={idx}>{trimmed}</p>;
    });
  };

  return (
    <ServiceLayout currentService="blog">
      <div className="blog-page">
        <section className="blog-hero">
          <div className="blog-hero-content">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", marginBottom: "18px" }}>
              <nav className="blog-crumbs" aria-label="Breadcrumb" style={{ marginBottom: 0 }}>
                <Link to="/">{t("nav", "home", "Home")}</Link>
                <span className="sep">/</span>
                <Link to="/blog">{t("nav", "blog", "Blog")}</Link>
                <span className="sep">/</span>
                <span className="active">Admin</span>
              </nav>

              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <Link
                  to="/blog"
                  style={{
                    padding: "9px 16px",
                    borderRadius: "8px",
                    border: "1px solid rgba(255,255,255,0.28)",
                    background: "rgba(255,255,255,0.08)",
                    color: "#fff",
                    fontSize: "13px",
                    fontWeight: "600",
                    textDecoration: "none",
                  }}
                >
                  ← View Public Blog
                </Link>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={handleAdminLogout}
                    style={{
                      padding: "9px 16px",
                      borderRadius: "8px",
                      border: "1px solid rgba(250, 100, 38, 0.55)",
                      background: "rgba(250, 100, 38, 0.2)",
                      color: "#fff",
                      fontSize: "13px",
                      fontWeight: "600",
                      cursor: "pointer",
                    }}
                  >
                    🔓 {adminCopy.adminLogoutBtn}
                  </button>
                )}
              </div>
            </div>

            <span className="blog-badge">🔒 {adminCopy.adminModalTitle}</span>
            <h1>{isAdmin ? "Admin Publishing & Content Portal" : adminCopy.adminModalTitle}</h1>
            <p>
              {isAdmin
                ? "Publish articles, PDF reports, and documents directly to the public Blog page, and review incoming inquiries and newsletter signups."
                : adminCopy.adminModalSub}
            </p>
          </div>
        </section>

        <section className="blog-main-sec">
          {!isAdmin ? (
            <div
              style={{
                maxWidth: "460px",
                margin: "0 auto",
                background: "#ffffff",
                border: "1px solid #e9e8e3",
                borderRadius: "16px",
                padding: "32px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
              }}
            >
              <h2 style={{ fontSize: "22px", fontWeight: "700", margin: "0 0 8px", color: "#1a1b1f" }}>
                🔒 {adminCopy.adminModalTitle}
              </h2>
              <p style={{ fontSize: "14px", color: "#666", margin: "0 0 22px", lineHeight: "1.5" }}>
                {adminCopy.adminModalSub}
              </p>

              <form onSubmit={handleAdminLogin}>
                <div className="form-group">
                  <label htmlFor="adminPagePassword">{adminCopy.adminPasswordLabel}</label>
                  <input
                    id="adminPagePassword"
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
                <button type="submit" className="btn-publish" style={{ width: "100%" }} disabled={isLoggingIn}>
                  {isLoggingIn ? adminCopy.adminVerifying : adminCopy.adminSignIn}
                </button>
              </form>
            </div>
          ) : (
            <div>
              {apiUnavailable && (
                <div
                  role="status"
                  style={{
                    marginBottom: "20px",
                    padding: "12px 16px",
                    borderRadius: "10px",
                    background: "#fff8ec",
                    border: "1px solid #f2c97d",
                    color: "#7c5208",
                    fontSize: "13.5px",
                  }}
                >
                  Remote API is unavailable — running in local browser mode. Blog changes are saved in this browser; contact inquiries and newsletter subscriptions need an API.
                </div>
              )}
              {/* Admin Section Tabs */}
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "28px" }}>
                {[
                  { key: "publish", label: "📝 Upload & Publish Blog" },
                  { key: "manage", label: `📚 Published Blogs (${posts.length})` },
                  { key: "inquiries", label: `✉️ Contact Inquiries (${inquiries.length})` },
                  { key: "newsletter", label: `📰 Newsletter Subscribers (${subscribers.length})` },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    className={`filter-pill ${activeAdminTab === tab.key ? "active" : ""}`}
                    onClick={() => setActiveAdminTab(tab.key)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeAdminTab === "publish" && (
                <div
                  style={{
                    background: "#ffffff",
                    border: "1px solid #e9e8e3",
                    borderRadius: "16px",
                    overflow: "hidden",
                    boxShadow: "0 6px 24px rgba(0,0,0,0.04)",
                  }}
                >
                  <div className="blog-modal-tabs">
                    <button
                      type="button"
                      className={`modal-tab-btn ${activeEditorTab === "write" ? "active" : ""}`}
                      onClick={() => setActiveEditorTab("write")}
                    >
                      {t("blog", "tabWrite", "Write & Details")}
                    </button>
                    <button
                      type="button"
                      className={`modal-tab-btn ${activeEditorTab === "preview" ? "active" : ""}`}
                      onClick={() => setActiveEditorTab("preview")}
                    >
                      {t("blog", "tabPreview", "Live Preview")}
                    </button>
                  </div>

                  {publishSuccess && (
                    <div
                      role="status"
                      style={{
                        margin: "20px 30px 0",
                        padding: "12px 16px",
                        borderRadius: "8px",
                        background: "#eefaf0",
                        border: "1px solid #9bd7a6",
                        color: "#1f6f31",
                        fontSize: "14px",
                        fontWeight: "600",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: "10px",
                      }}
                    >
                      <span>{publishSuccess}</span>
                      <Link to="/blog" style={{ color: "#fa6426", fontWeight: "700", textDecoration: "none" }}>
                        View on Blog Page →
                      </Link>
                    </div>
                  )}

                  {activeEditorTab === "write" ? (
                    <form className="blog-modal-body" onSubmit={handlePublish}>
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

                      {(formState.formatType === "pdf" || formState.formatType === "document") && (
                        <div className="form-group">
                          <label>{formState.formatType === "pdf" ? "Upload PDF File *" : "Upload Document File *"}</label>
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
                        </label>
                        <textarea
                          rows={formState.formatType === "post" ? 8 : 4}
                          className="form-textarea"
                          required={formState.formatType === "post"}
                          placeholder={t("blog", "fieldContentPlaceholder", "Write the article body here...")}
                          value={formState.content}
                          onChange={(e) => setFormState({ ...formState, content: e.target.value })}
                        />
                      </div>

                      <div className="form-group">
                        <label>{t("blog", "fieldTags", "Tags (comma-separated)")}</label>
                        <input
                          type="text"
                          className="form-input"
                          placeholder={t("blog", "fieldTagsPlaceholder", "e.g., Brazil, India, Market Entry")}
                          value={formState.tags}
                          onChange={(e) => setFormState({ ...formState, tags: e.target.value })}
                        />
                      </div>

                      <div className="blog-modal-footer">
                        <div className="modal-footer-left">
                          <button type="button" className="btn-sec-json" onClick={handleExportJson}>
                            📥 {t("blog", "btnExportJson", "Export as JSON")}
                          </button>
                          <button type="button" className="btn-sec-json" onClick={() => jsonInputRef.current?.click()}>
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
                        <button type="submit" className="btn-publish" disabled={isPublishing}>
                          {isPublishing ? "Publishing..." : t("blog", "btnPublish", "Publish to Blog Page")}
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="blog-modal-body">
                      <div className="reader-body">
                        <h2 style={{ marginTop: 0 }}>{formState.title || "Untitled Publication"}</h2>
                        <p style={{ color: "#666" }}>{formState.summary}</p>
                        {formState.content && renderFormattedContent(formState.content)}
                      </div>
                      <div className="blog-modal-footer" style={{ padding: "16px 0 0" }}>
                        <button type="button" className="btn-sec-json" onClick={() => setActiveEditorTab("write")}>
                          ← Back to Edit
                        </button>
                        <button type="button" className="btn-publish" onClick={handlePublish} disabled={isPublishing}>
                          {isPublishing ? "Publishing..." : t("blog", "btnPublish", "Publish to Blog Page")}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeAdminTab === "manage" && (
                <div style={{ display: "grid", gap: "16px" }}>
                  {posts.length === 0 ? (
                    <div className="blog-empty-state">
                      <h3>No published items yet</h3>
                      <p>Use the Upload & Publish Blog tab to publish your first article, PDF, or document.</p>
                    </div>
                  ) : (
                    posts.map((post) => (
                      <div key={post.id} className="attachment-card" style={{ background: "#fff", marginTop: 0 }}>
                        <div>
                          <div style={{ fontSize: "12px", color: "#fa6426", fontWeight: "700", textTransform: "uppercase" }}>
                            {(post.formatType || "post").toUpperCase()} · {post.category} · {post.date}
                          </div>
                          <div style={{ fontSize: "17px", fontWeight: "700", color: "#1a1b1f", margin: "4px 0" }}>
                            {post.title}
                          </div>
                          <div style={{ fontSize: "13px", color: "#666" }}>{post.author}</div>
                        </div>
                        <div className="attachment-actions">
                          <Link to="/blog" className="btn-attachment-secondary">
                            View on Blog →
                          </Link>
                          <button type="button" className="btn-delete-post" onClick={() => handleDeletePost(post.id)}>
                            {adminCopy.deleteBtn}
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {activeAdminTab === "inquiries" && (
                <div style={{ display: "grid", gap: "16px" }}>
                  {inquiries.length === 0 ? (
                    <div className="blog-empty-state">
                      <h3>No contact inquiries yet</h3>
                      <p>Messages submitted via the Contact Us page will appear here.</p>
                    </div>
                  ) : (
                    inquiries.map((inq) => (
                      <div
                        key={inq._id}
                        style={{
                          background: "#fff",
                          border: "1px solid #e9e8e3",
                          borderRadius: "12px",
                          padding: "20px",
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", marginBottom: "8px" }}>
                          <strong>
                            {inq.name} ({inq.email})
                          </strong>
                          <span style={{ fontSize: "12px", color: "#888" }}>
                            {inq.corridor} · {new Date(inq.createdAt).toLocaleString()}
                          </span>
                        </div>
                        {inq.company && <div style={{ fontSize: "13px", color: "#666", marginBottom: "6px" }}>Company: {inq.company}</div>}
                        {inq.subject && <div style={{ fontSize: "14px", fontWeight: "600", marginBottom: "6px" }}>{inq.subject}</div>}
                        <p style={{ margin: 0, fontSize: "14px", color: "#333", lineHeight: "1.6" }}>{inq.message}</p>
                      </div>
                    ))
                  )}
                </div>
              )}

              {activeAdminTab === "newsletter" && (
                <div style={{ display: "grid", gap: "12px" }}>
                  {subscribers.length === 0 ? (
                    <div className="blog-empty-state">
                      <h3>No newsletter subscribers yet</h3>
                      <p>Emails subscribed from the footer newsletter bar will appear here.</p>
                    </div>
                  ) : (
                    subscribers.map((sub) => (
                      <div key={sub._id} className="attachment-card" style={{ background: "#fff", marginTop: 0 }}>
                        <strong style={{ fontSize: "14px", color: "#1a1b1f" }}>{sub.email}</strong>
                        <span style={{ fontSize: "12.5px", color: "#777" }}>
                          {new Date(sub.createdAt).toLocaleString()}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </ServiceLayout>
  );
}
