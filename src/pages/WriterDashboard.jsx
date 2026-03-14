import { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  PenSquare,
  Calendar as CalIcon,
  Wallet,
  Settings,
  LogOut,
  Eye,
  ThumbsUp,
  DollarSign,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import "./WriterDashboard.css";

export default function WriterDashboard() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("dashboard");
  const [blogs, setBlogs] = useState([]);

  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date().getDate());

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [preview, setPreview] = useState(null);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    if (!user || user.role !== "writer") navigate("/");
    const stored = JSON.parse(localStorage.getItem("blogs")) || [];
    setBlogs(stored);
  }, [user, navigate]);

  /* ===== Calendar Logic ===== */
  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate();

  const firstDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  ).getDay();

  const monthName = currentDate.toLocaleString("default", {
    month: "long"
  });

  const changeMonth = (offset) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + offset);
    setCurrentDate(newDate);
  };

  /* ===== Data Filtering ===== */
  const myBlogs = blogs.filter(b => b.author === user?.email);
  const publishedBlogs = myBlogs.filter(b => !b.isDraft);
  const draftBlogs = myBlogs.filter(b => b.isDraft);

  const topArticles = publishedBlogs
    .sort((a, b) => (b.likes || 0) - (a.likes || 0))
    .slice(0, 4);

  const totalEarnings = myBlogs.reduce(
    (s, b) => s + ((b.likes || 0) * 2),
    0
  );

  /* ===== NEW FEATURES: Edit, Delete, Publish ===== */
  const handleSubmit = (isDraft = false) => {
    if (!title || !content) return alert("Title & Content required");

    let updated;
    if (editingId) {
      // EDIT existing blog
      updated = blogs.map(blog =>
        blog.id === editingId
          ? { ...blog, title, content, isDraft }
          : blog
      );
    } else {
      // NEW blog
      const newBlog = {
        id: Date.now(),
        title,
        content,
        author: user.email,
        likes: 0,
        views: 0,
        isDraft,
        media: preview,
        date: new Date().toLocaleDateString()
      };
      updated = [...blogs, newBlog];
    }

    localStorage.setItem("blogs", JSON.stringify(updated));
    setBlogs(updated);
    setTitle(""); setContent(""); setEditingId(null); setPreview(null);
    setActiveTab("dashboard");
  };

  const handleDelete = (id) => {
    if (!confirm("Delete this blog?")) return;
    const updated = blogs.filter(blog => blog.id !== id);
    localStorage.setItem("blogs", JSON.stringify(updated));
    setBlogs(updated);
  };

  const handleEdit = (blog) => {
    setTitle(blog.title);
    setContent(blog.content);
    setEditingId(blog.id);
    setActiveTab("article");
  };

  const handlePublish = (id) => {
    const updated = blogs.map(blog =>
      blog.id === id ? { ...blog, isDraft: false } : blog
    );
    localStorage.setItem("blogs", JSON.stringify(updated));
    setBlogs(updated);
  };

  return (
    <div className="dashboard-page-container">
      {/* SIDEBAR - Updated with new tabs */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">✨</div>
          <span>BLOGIFYY</span>
        </div>

        <nav className="sidebar-nav">
          <button
            className={`nav-item ${activeTab === "dashboard" ? "active" : ""}`}
            onClick={() => setActiveTab("dashboard")}
          >
            <LayoutDashboard size={20} /> <span>Dashboard</span>
          </button>

          <button
            className={`nav-item ${activeTab === "article" ? "active" : ""}`}
            onClick={() => setActiveTab("article")}
          >
            <PenSquare size={20} /> <span>Write Article</span>
          </button>

          <button
            className={`nav-item ${activeTab === "myblogs" ? "active" : ""}`}
            onClick={() => setActiveTab("myblogs")}
          >
            <FileText size={20} /> <span>My Blogs</span>
          </button>

          <button
            className={`nav-item ${activeTab === "drafts" ? "active" : ""}`}
            onClick={() => setActiveTab("drafts")}
          >
            <Wallet size={20} /> <span>Draft Blogs</span>
          </button>

          <button
            className={`nav-item ${activeTab === "published" ? "active" : ""}`}
            onClick={() => setActiveTab("published")}
          >
            <Settings size={20} /> <span>Published</span>
          </button>
        </nav>

        <button className="logout-button" onClick={logout}>
          <LogOut size={18} /> Logout
        </button>
      </aside>

      {/* MAIN */}
      <main className="dashboard-main">
        {/* DASHBOARD TAB */}
        {activeTab === "dashboard" && (
          <div className="dashboard-content-grid">
            <div className="content-left">
              <header className="welcome-banner">
                <div className="banner-text">
                  <h1>Hello {user?.email?.split("@")[0]}!</h1>
                  <p>Write amazing stories and grow your audience with our creative tools.</p>
                  <button className="write-btn" onClick={() => setActiveTab("article")}>
                    Write new post
                  </button>
                </div>
                <img
                  src="https://cdni.iconscout.com/illustration/premium/thumb/female-freelancer-working-on-laptop-at-home-4340534-3605304.png"
                  alt="Writer"
                  className="banner-illustration"
                />
              </header>

              <section className="top-articles-section">
                <div className="section-header">
                  <h2>Top articles</h2>
                  <span className="date-filter">📅 {monthName}</span>
                </div>
                <div className="article-list">
                  {topArticles.length > 0 ? (
                    topArticles.map((blog, idx) => (
                      <div key={blog.id} className="article-item">
                        <div className="article-info">
                          <span className="index">{String(idx + 1).padStart(2, "0")}</span>
                          <div className="article-thumb">
                            {blog.media ? <img src={blog.media} alt="" /> : "📄"}
                          </div>
                          <div className="article-content">
                            <h4>{blog.title}</h4>
                            <p className="article-date">{blog.date}</p>
                            <p className="article-preview">{blog.content?.substring(0, 90)}...</p>
                          </div>
                        </div>
                        <div className="article-stats">
                          <span><Eye size={14} /> {blog.views}</span>
                          <span><ThumbsUp size={14} /> {blog.likes}</span>
                          <span><DollarSign size={14} /> {blog.likes * 2}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="empty-msg">No articles published yet.</p>
                  )}
                </div>
              </section>
            </div>

            <aside className="content-right">
              <div className="stat-card cyan">
                <div className="stat-icon"><DollarSign /></div>
                <div>
                  <h3>₹{totalEarnings}</h3>
                  <p>Total earning</p>
                </div>
              </div>

              <div className="stat-card purple">
                <div className="stat-icon"><FileText /></div>
                <div>
                  <h3>{publishedBlogs.length}</h3>
                  <p>Published</p>
                </div>
              </div>

              <div className="stat-card pink">
                <div className="stat-icon"><PenSquare /></div>
                <div>
                  <h3>{draftBlogs.length}</h3>
                  <p>Drafts</p>
                </div>
              </div>

              <div className="calendar-widget">
                <div className="cal-header">
                  <button onClick={() => changeMonth(-1)}><ChevronLeft size={16} /></button>
                  <span>{monthName} {currentDate.getFullYear()}</span>
                  <button onClick={() => changeMonth(1)}><ChevronRight size={16} /></button>
                </div>
                <div className="cal-body">
                  <div className="weekdays-grid">
                    {["S","M","T","W","T","F","S"].map(d => (
                      <span key={d}>{d}</span>
                    ))}
                  </div>
                  <div className="days-grid">
                    {[...Array(firstDayOfMonth)].map((_, i) => (
                      <span key={i} className="empty-day"></span>
                    ))}
                    {[...Array(daysInMonth)].map((_, i) => {
                      const day = i + 1;
                      const isToday = day === new Date().getDate() && 
                        currentDate.getMonth() === new Date().getMonth();
                      return (
                        <span
                          key={day}
                          className={`day-cell ${selectedDate === day ? "selected" : ""} ${isToday ? "is-today" : ""}`}
                          onClick={() => setSelectedDate(day)}
                        >
                          {day}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}

        {/* WRITE ARTICLE TAB */}
        {activeTab === "article" && (
          <div className="editor-view">
            <h2 className="section-title">{editingId ? "Edit Story" : "Write New Story"}</h2>
            <div className="editor-card">
              <input
                className="editor-input"
                placeholder="Title"
                value={title}
                onChange={e => setTitle(e.target.value)}
              />
              <textarea
                className="editor-area"
                placeholder="Write content..."
                rows={12}
                value={content}
                onChange={e => setContent(e.target.value)}
              />
              <div className="editor-footer">
                <button className="draft-btn" onClick={() => handleSubmit(true)}>
                  Save Draft
                </button>
                <button className="publish-btn" onClick={() => handleSubmit(false)}>
                  {editingId ? "Update" : "Publish"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MY BLOGS TAB */}
        {activeTab === "myblogs" && (
          <div className="blogs-list-view">
            <h2 className="section-title">My Blogs</h2>
            <div className="blogs-grid">
              {myBlogs.length === 0 ? (
                <p className="empty-msg">No blogs yet. <button className="write-btn" onClick={() => setActiveTab("article")}>Create one!</button></p>
              ) : (
                myBlogs.map(blog => (
                  <div key={blog.id} className="blog-card">
                    <div className="blog-header">
                      <h3>{blog.title}</h3>
                      <span className={`status ${blog.isDraft ? 'draft' : 'published'}`}>
                        {blog.isDraft ? 'Draft' : 'Published'}
                      </span>
                    </div>
                    <p className="blog-preview">{blog.content.substring(0, 100)}...</p>
                    <div className="blog-actions">
                      <button onClick={() => handleEdit(blog)} className="edit-btn">Edit</button>
                      <button onClick={() => handleDelete(blog.id)} className="delete-btn">Delete</button>
                      {blog.isDraft && (
                        <button onClick={() => handlePublish(blog.id)} className="publish-btn-small">Publish</button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* DRAFTS TAB */}
        {activeTab === "drafts" && (
          <div className="blogs-list-view">
            <h2 className="section-title">Draft Blogs ({draftBlogs.length})</h2>
            <div className="blogs-grid">
              {draftBlogs.length === 0 ? (
                <p className="empty-msg">No drafts. <button className="write-btn" onClick={() => setActiveTab("article")}>Start writing!</button></p>
              ) : (
                draftBlogs.map(blog => (
                  <div key={blog.id} className="blog-card">
                    <h3>{blog.title}</h3>
                    <div className="blog-actions">
                      <button onClick={() => handlePublish(blog.id)} className="publish-btn-small">Publish</button>
                      <button onClick={() => handleDelete(blog.id)} className="delete-btn">Delete</button>
                      <button onClick={() => handleEdit(blog)} className="edit-btn">Edit</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* PUBLISHED TAB */}
        {activeTab === "published" && (
          <div className="blogs-list-view">
            <h2 className="section-title">Published Blogs ({publishedBlogs.length})</h2>
            <div className="blogs-grid">
              {publishedBlogs.length === 0 ? (
                <p className="empty-msg">No published blogs yet.</p>
              ) : (
                publishedBlogs.map(blog => (
                  <div key={blog.id} className="blog-card">
                    <div className="blog-header">
                      <h3>{blog.title}</h3>
                      <div className="blog-stats">
                        <span><Eye size={16} /> {blog.views || 0}</span>
                        <span><ThumbsUp size={16} /> {blog.likes || 0}</span>
                        <span><DollarSign size={16} /> ₹{(blog.likes || 0) * 2}</span>
                      </div>
                    </div>
                    <div className="blog-actions">
                      <button onClick={() => handleEdit(blog)} className="edit-btn">Edit</button>
                      <button onClick={() => handleDelete(blog.id)} className="delete-btn">Delete</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
   