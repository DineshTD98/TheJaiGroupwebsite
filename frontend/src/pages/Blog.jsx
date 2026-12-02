import React, { useState, useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import ServiceLayout from "../components/ServiceLayout.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import "./Blog.css";

const STORAGE_KEY = "thejaigroup_uploaded_blogs";
const API_URL = import.meta.env.VITE_API_URL || "";

export default function Blog() {
  const { t, locale } = useLanguage();
  const fileInputRef = useRef(null);
  const jsonInputRef = useRef(null);

  // Load cached posts first, then hydrate from backend MongoDB Atlas
  const [posts, setPosts] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          // Filter out any previous dummy/example IDs so only genuine user uploads remain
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
    fetch(`${API_URL}/api/blogs`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((data) => {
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
  const [searchQuery, setSearchQuery] = useState("");

  // Modal states
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [activeModalTab, setActiveModalTab] = useState("write"); // 'write' | 'preview'
  const [selectedPostForReader, setSelectedPostForReader] = useState(null);

  // Form State for new blog upload
  const [formState, setFormState] = useState({
    title: "",
    category: "Market Entry & Trade",
    author: "The Jai Group Advisory",
    authorRole: "Senior Practice Lead",
    readTime: "5 min read",
    summary: "",
    content: "",
    tags: "Market Entry, Brazil, India, Expansion",
    image: "",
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
      const matchesCategory =
        selectedCategory === "all" || post.category.toLowerCase() === selectedCategory.toLowerCase();
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q) ||
        (post.tags && post.tags.some((t) => t.toLowerCase().includes(q)));
      return matchesCategory && matchesSearch;
    });
  }, [posts, selectedCategory, searchQuery]);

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

  // Auto-calculate read time based on word count
  useEffect(() => {
    const words = (formState.content || "").trim().split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    setFormState((prev) => ({
      ...prev,
      readTime: `${minutes} min read`,
    }));
  }, [formState.content]);

  // Handle Publish Blog Post
  const handlePublish = async (e) => {
    e.preventDefault();
    if (!formState.title.trim()) {
      alert("Please enter a title for the blog post.");
      return;
    }
    if (!formState.summary.trim()) {
      alert("Please provide a brief executive summary.");
      return;
    }
    if (!formState.content.trim()) {
      alert("Please write the blog content.");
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
      readTime: formState.readTime || "5 min read",
      date: new Date().toLocaleDateString(locale === "pt" ? "pt-BR" : locale === "es" ? "es-ES" : "en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      image: formState.image || "",
      summary: formState.summary.trim(),
      content: formState.content.trim(),
      tags: tagsArray,
      isUserUploaded: true,
    };

    let savedPost = { ...payload, id: "post-" + Date.now() };
    try {
      const response = await fetch(`${API_URL}/api/blogs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (response.ok) {
        savedPost = await response.json();
      }
    } catch (err) {
      console.warn("Saving blog locally; backend unavailable:", err);
    }

    const updated = [savedPost, ...posts];
    savePosts(updated);

    // Reset and close
    setFormState({
      title: "",
      category: "Market Entry & Trade",
      author: "The Jai Group Advisory",
      authorRole: "Senior Practice Lead",
      readTime: "5 min read",
      summary: "",
      content: "",
      tags: "Market Entry, Brazil, India, Expansion",
      image: "",
      isUserUploaded: true,
    });
    setIsUploadModalOpen(false);
    setActiveModalTab("write");
  };

  // Export current form state or selected post as JSON
  const handleExportJson = () => {
    const dataToExport = {
      title: formState.title || "The Jai Group Strategic Briefing",
      category: formState.category,
      author: formState.author,
      authorRole: formState.authorRole,
      readTime: formState.readTime,
      summary: formState.summary,
      content: formState.content,
      tags: formState.tags,
      date: new Date().toISOString(),
      version: "1.0",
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
          category: json.category || prev.category,
          author: json.author || prev.author,
          authorRole: json.authorRole || prev.authorRole,
          summary: json.summary || prev.summary,
          content: json.content || prev.content,
          tags: Array.isArray(json.tags) ? json.tags.join(", ") : json.tags || prev.tags,
          readTime: json.readTime || prev.readTime,
          image: json.image || prev.image,
        }));
        alert("Blog JSON imported successfully into form!");
      } catch (err) {
        alert("Failed to parse JSON file. Please verify the format.");
      }
    };
    reader.readAsText(file);
  };

  // Delete an uploaded post
  const handleDeletePost = async (id) => {
    if (window.confirm(t("blog", "confirmDelete", "Are you sure you want to delete this post?"))) {
      if (/^[0-9a-fA-F]{24}$/.test(id)) {
        try {
          await fetch(`${API_URL}/api/blogs/${id}`, { method: "DELETE" });
        } catch (err) {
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

        {/* Category Filter Pills (shown when categories exist) */}
        {categories.length > 1 && (
          <div className="blog-filters-bar">
            <div className="blog-filters-content">
              {categories.map((cat) => {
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
            /* Clean Empty State ready for uploads */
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
                No Articles Published Yet
              </h3>
              <p style={{ fontSize: "15px", color: "#666", lineHeight: "1.6", maxWidth: "460px", margin: "0 auto 26px" }}>
                The blog page is ready. Click the button below to upload and publish your first article, case study, or market intelligence briefing.
              </p>
              <button
                type="button"
                className="btn-upload-blog"
                onClick={() => setIsUploadModalOpen(true)}
                style={{ margin: "0 auto" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M12 5v14M5 12h14" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Upload New Blog Post</span>
              </button>
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="blog-empty-state">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#fa6426" strokeWidth="1.8">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <h3>No articles found</h3>
              <p>{t("blog", "noResults", "No articles found matching your search. Try different keywords or browse all categories.")}</p>
              <button
                type="button"
                className="filter-pill active"
                style={{ marginTop: "16px" }}
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                }}
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="blog-grid">
              {filteredPosts.map((post) => (
                <article key={post.id} className="blog-card">
                  <span className="user-post-badge">New Upload</span>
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
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <span style={{ fontSize: "36px", opacity: 0.8 }}>📝</span>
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
                        <button
                          type="button"
                          className="btn-delete-post"
                          title="Delete this article"
                          onClick={() => handleDeletePost(post.id)}
                        >
                          Delete
                        </button>
                        <button
                          type="button"
                          className="btn-read-link"
                          onClick={() => setSelectedPostForReader(post)}
                        >
                          <span>{t("blog", "readArticle", "Read")}</span>
                          <span aria-hidden="true">→</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Upload Modal ("New Blog Uploadable Format") */}
        {isUploadModalOpen && (
          <div className="blog-modal-overlay" onClick={() => setIsUploadModalOpen(false)}>
            <div className="blog-modal-container" onClick={(e) => e.stopPropagation()}>
              <div className="blog-modal-header">
                <div>
                  <h2>{t("blog", "modalTitle", "Upload / Publish New Blog Post")}</h2>
                  <p>{t("blog", "modalSubtitle", "Add a new perspective, case study, or trade briefing to The Jai Group knowledge hub.")}</p>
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

                  {/* Featured Image Upload Options */}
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
                      {t("blog", "fieldContent", "Full Article Content (Markdown / Formatted) *")}
                      <span style={{ fontSize: "12px", fontWeight: "400", color: "#888", marginLeft: "8px" }}>
                        ({formState.readTime} auto-calculated)
                      </span>
                    </label>
                    <textarea
                      rows="8"
                      className="form-textarea"
                      required
                      placeholder={t(
                        "blog",
                        "fieldContentPlaceholder",
                        "Write the article body here. Supports ## Headings, bullet points, quotes, and paragraphs..."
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
                      <button type="submit" className="btn-publish">
                        {t("blog", "btnPublish", "Publish Blog Post")}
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
                      <div className="blog-card-media">
                        {formState.image ? (
                          <img src={formState.image} alt="Preview" className="blog-card-img" />
                        ) : (
                          <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#222" }}>
                            <span style={{ fontSize: "36px" }}>📝</span>
                          </div>
                        )}
                        <span className="blog-card-category">{formState.category}</span>
                        <span className="blog-card-readtime">{formState.readTime}</span>
                      </div>
                      <div className="blog-card-body">
                        <span className="blog-card-date">Today</span>
                        <h3 className="blog-card-title">{formState.title || "Untitled Strategic Article"}</h3>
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

                  <div style={{ borderTop: "1px solid #eee", paddingTop: "24px" }}>
                    <p style={{ fontSize: "12.5px", color: "#888", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "700" }}>
                      Article Body Preview:
                    </p>
                    <div className="reader-body">
                      {formState.content ? (
                        renderFormattedContent(formState.content)
                      ) : (
                        <p style={{ fontStyle: "italic", color: "#999" }}>Content will be formatted here...</p>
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
                    <button type="button" className="btn-publish" onClick={handlePublish}>
                      {t("blog", "btnPublish", "Publish Blog Post")}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Full Article Reader Modal */}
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
                <div style={{ height: "240px", background: "linear-gradient(135deg, #1c1d22 0%, #2f3039 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: "48px" }}>📝</span>
                </div>
              )}

              <div className="reader-content-wrap">
                <div className="reader-meta-bar">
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

                <div className="reader-body">
                  {renderFormattedContent(selectedPostForReader.content)}
                </div>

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
                      {selectedPostForReader.tags.map((t, idx) => (
                        <span key={idx} className="tag-badge">
                          #{t}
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
