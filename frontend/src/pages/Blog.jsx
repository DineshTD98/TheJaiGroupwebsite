import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import ServiceLayout from "../components/ServiceLayout.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import apiClient from "../api/client.js";
import { adminBlogCopy } from "../data/pageTranslations.js";
import "./Blog.css";

const STORAGE_KEY = "thejaigroup_uploaded_blogs";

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

  // Load cached posts first, then hydrate from the remote API when available.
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
      .get("/TJG/blogs")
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
        // Keep the localStorage fallback if the remote API is unavailable.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedFormat, setSelectedFormat] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPostForReader, setSelectedPostForReader] = useState(null);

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

  const categories = useMemo(() => {
    const set = new Set();
    posts.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return ["all", ...Array.from(set)];
  }, [posts]);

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
        (post.tags && post.tags.some((tag) => tag.toLowerCase().includes(q)));
      return matchesFormat && matchesCategory && matchesSearch;
    });
  }, [posts, selectedFormat, selectedCategory, searchQuery]);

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
        {/* Hero Section with Admin Button in the Top-Right Corner */}
        <section className="blog-hero">
          <div className="blog-hero-content">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                marginBottom: "20px",
              }}
            >
              <nav className="blog-crumbs" aria-label="Breadcrumb" style={{ marginBottom: 0 }}>
                <Link to="/">{t("nav", "home", "Home")}</Link>
                <span className="sep">/</span>
                <span className="active">{t("nav", "blog", "Blog")}</span>
              </nav>

              <Link
                to="/admin"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "8px 16px",
                  borderRadius: "8px",
                  border: "1px solid rgba(255, 255, 255, 0.28)",
                  background: "rgba(255, 255, 255, 0.1)",
                  color: "#ffffff",
                  fontSize: "13px",
                  fontWeight: "600",
                  textDecoration: "none",
                  transition: "background 0.2s ease, border-color 0.2s ease",
                }}
              >
                <span>🔒</span>
                <span>{t("nav", "admin", "Admin")}</span>
              </Link>
            </div>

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
              <div className="blog-search-wrap" style={{ maxWidth: "560px" }}>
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

        {/* Public Blog Grid */}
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
                </svg>
              </div>
              <h3 style={{ fontSize: "22px", fontWeight: "700", color: "#1c1d22", marginBottom: "10px" }}>
                {adminCopy.emptyPublicTitle}
              </h3>
              <p style={{ fontSize: "15px", color: "#666", lineHeight: "1.6", maxWidth: "480px", margin: "0 auto" }}>
                {adminCopy.emptyPublicDesc}
              </p>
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
                          <span
                            style={{
                              fontSize: "12px",
                              color: "#d1d3db",
                              maxWidth: "90%",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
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
                  </article>
                );
              })}
            </div>
          )}
        </section>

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
      </div>
    </ServiceLayout>
  );
}
