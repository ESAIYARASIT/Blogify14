import { useState, useEffect, useRef, useContext, useCallback } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown, Search, Plus, Home, BookOpen, Compass } from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import blogs from "../data/blogs";
import cookingData from "../data/cookingData";
import personalData from "../data/personalData";
import travelData from "../data/travelData";

export default function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [exploreDropdownOpen, setExploreDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const searchRef = useRef(null);
  const exploreRef = useRef(null);
  const sidebarRef = useRef(null);

  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const linkStyle = "hover:text-black dark:hover:text-white transition duration-200";
  const activeStyle = "text-black dark:text-white font-semibold";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // ✅ COMBINE ALL DATA SOURCES WITH PROPER STRUCTURE
  const allData = [
    ...blogs.map(post => ({ 
      ...post, 
      source: 'blogs',
      route: `/blog/${post.id}`,
      type: 'blog'
    })),
    ...cookingData.map(post => ({ 
      ...post, 
      source: 'cooking',
      route: `/cooking/${post.id}`,
      type: 'cooking'
    })),
    ...personalData.map(post => ({ 
      ...post, 
      source: 'personal', 
      route: `/personal/${post.id}`,
      type: 'personal'
    })),
    ...travelData.map(post => ({ 
      ...post, 
      source: 'travel',
      route: `/travel/${post.id}`,
      type: 'travel'
    }))
  ];

  // ✅ OPTIMIZED SEARCH FUNCTION
  const handleSearch = useCallback((e) => {
    const query = e.target.value.toLowerCase().trim();
    setSearchQuery(query);
    
    if (query.length > 0 && query.length < 50) {
      setIsSearching(true);
      
      const results = allData.filter(post => {
        const titleMatch = post.title?.toLowerCase().includes(query);
        const descMatch = (post.description || post.content || '')?.toLowerCase().includes(query);
        const categoryMatch = post.category?.toLowerCase().includes(query);
        const tagsMatch = post.tags?.some(tag => tag.toLowerCase().includes(query));
        const authorMatch = post.author?.toLowerCase().includes(query);
        
        return titleMatch || descMatch || categoryMatch || tagsMatch || authorMatch;
      }).slice(0, 6);
      
      setSearchResults(results);
      setShowResults(true);
    } else {
      setSearchResults([]);
      setShowResults(false);
    }
    setIsSearching(false);
  }, [allData]);

  // ✅ PERFECT REDIRECT + AUTO CLOSE
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      if (searchResults.length > 0) {
        navigate(searchResults[0].route);
      } else {
        navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      }
      closeSearch();
    }
  };

  // ✅ CLICK RESULT → REDIRECT + CLOSE IMMEDIATELY
  const handleResultClick = useCallback((post) => {
    navigate(post.route, { replace: true }); // replace: true prevents back button spam
    closeSearch();
  }, [navigate]);

  // ✅ CLEAN CLOSE
  const closeSearch = () => {
    setShowResults(false);
    setSearchQuery("");
    setSearchResults([]);
  };

  const handleGetStarted = () => {
    navigate("/writer-signup");
  };

  // ✅ CLICK OUTSIDE HANDLER - IMPROVED
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
      }
      if (exploreRef.current && !exploreRef.current.contains(event.target)) {
        setExploreDropdownOpen(false);
      }
      if (sidebarRef.current && !sidebarRef.current.contains(event.target) && sidebarOpen) {
        setSidebarOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [sidebarOpen]);

  // ✅ ESC KEY SUPPORT
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeSearch();
      }
    };
    if (showResults) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [showResults]);

  return (
    <>
      {/* NAVBAR */}
      <nav className="fixed w-full bg-white dark:bg-gray-900 shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
              Blogifyy
            </Link>

            <div className="hidden md:flex items-center space-x-4 lg:space-x-8 text-gray-600 dark:text-gray-300">
              {/* ✅ TRANSPARENT GLASS SEARCH BAR */}
              <div className="relative w-74" ref={searchRef}>
                <form onSubmit={handleSearchSubmit} className="flex">
                  <div className="relative w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={handleSearch}
                      placeholder="What are you looking for🔍 "
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      autoComplete="off"
                    />
                  </div>
                </form>

                {/* ✅ TRANSPARENT GLASS SEARCH RESULTS */}
                {showResults && (
                  <div className="absolute top-full left-0 w-full mt-1 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border border-white/30 dark:border-gray-700/30 shadow-2xl rounded-xl max-h-80 overflow-y-auto z-50">
                    <div className="p-2 border-b border-white/50 dark:border-gray-800/50 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm">
                      <span className="text-xs text-gray-600 dark:text-gray-300 font-medium">
                        {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} found
                      </span>
                    </div>
                    
                    {isSearching ? (
                      <div className="p-4 text-center text-gray-500 dark:text-gray-400 text-sm backdrop-blur-sm">
                        Searching...
                      </div>
                    ) : searchResults.length > 0 ? (
                      searchResults.map((post) => (
                        <button
                          key={`${post.source}-${post.id}`}
                          onClick={() => handleResultClick(post)}
                          className="w-full text-left p-4 hover:bg-white/70 dark:hover:bg-gray-800/70 backdrop-blur-sm border-b border-white/30 dark:border-gray-800/30 last:border-b-0 transition-all duration-200 flex items-start gap-3 group"
                        >
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-12 h-12 rounded-lg object-cover flex-shrink-0 shadow-md group-hover:shadow-xl transition-shadow duration-200"
                            loading="lazy"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="font-semibold text-sm leading-tight line-clamp-2 mb-1 text-gray-900 dark:text-white">
                              {post.title}
                            </div>
                            <div className="text-xs text-gray-600 dark:text-gray-300 line-clamp-2 mb-2">
                              {post.description || post.content || 'No description available'}
                            </div>
                            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                              <span className="px-2 py-0.5 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 text-blue-700 dark:text-blue-300 border border-blue-200/50 dark:border-blue-800/50 rounded-full font-medium backdrop-blur-sm">
                                {post.type}
                              </span>
                              <span className="font-medium">{post.category}</span>
                              <span className="ml-auto text-gray-400">{post.date}</span>
                            </div>
                          </div>
                        </button>
                      ))
                    ) : (
                      <div className="p-8 text-center text-gray-500 dark:text-gray-400 backdrop-blur-sm">
                        <Search className="mx-auto h-12 w-12 text-gray-300 mb-2 opacity-50" />
                        <p className="text-sm font-medium mb-1">No results found</p>
                        <p className="text-xs">Try different keywords</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <NavLink to="/" className={({ isActive }) => `${linkStyle} ${isActive ? activeStyle : ""} flex items-center gap-1`}>
                <Home size={18} /> Home
              </NavLink>

              <Link to={`/blog/${blogs[0]?.id || 1}`} className={`${linkStyle} ${activeStyle} flex items-center gap-1 font-semibold`}>
                <BookOpen size={18} /> Read Article
              </Link>

        <NavLink
  to="/Explore"
  className={({ isActive }) =>
    `${linkStyle} ${isActive ? activeStyle : ""} flex items-center gap-1`
  }
>
<Compass size={18} />
  Explore More
</NavLink>

              <Link 
                to="/writer-signup"
                onClick={handleGetStarted}
                className={`${activeStyle} bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-1.5 rounded-lg font-semibold shadow-lg hover:from-emerald-600 hover:to-teal-600 hover:shadow-xl transition-all duration-200 flex items-center gap-1.5 text-sm`}
              >
                <Plus size={16} />
                Get Start
              </Link>

              {user && (
                <div className="flex items-center gap-4">
                  {user.role === "writer" && (
                    <Link to="/writer-dashboard" className="text-blue-600 font-bold">Dashboard</Link>
                  )}
                  <button onClick={handleLogout} className="text-red-500 hover:text-red-700 font-medium">Logout</button>
                </div>
              )}
            </div>

            <button className="md:hidden text-gray-800 dark:text-white p-2" onClick={() => setSidebarOpen(true)}>
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE SIDEBAR - SAME AS BEFORE */}
      <div className={`fixed inset-0 z-40 ${sidebarOpen ? "block" : "hidden"} md:hidden`}>
        <div 
          className="absolute inset-0 bg-black/50" 
          onClick={() => {
            setSidebarOpen(false);
            setExploreDropdownOpen(false);
          }}
        />
        
        <div 
          ref={sidebarRef}
          className={`absolute left-0 top-0 h-full w-72 backdrop-blur-xl bg-white/15 dark:bg-gray-900/15 shadow-2xl border-r border-white/20 dark:border-gray-700/30 transform transition-transform duration-300 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between p-4 border-b border-white/30 dark:border-gray-700/40">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Menu</h2>
            <button 
              onClick={() => {
                setSidebarOpen(false);
                setExploreDropdownOpen(false);
              }}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X size={24} className="text-gray-700 dark:text-gray-300" />
            </button>
          </div>

          <div className="flex flex-col p-4 space-y-2 pt-2">
            <Link 
              to="/" 
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 p-4 rounded-xl text-blue-600 font-bold bg-white/20 dark:bg-gray-800/30 hover:bg-white/40 dark:hover:bg-gray-800/50 backdrop-blur-sm transition-all duration-200 min-h-[52px]"
            >
              <Home size={22} />
              <span>Home</span>
            </Link>

            <Link 
              to={`/blog/${blogs[0]?.id || 1}`} 
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 p-4 rounded-xl text-blue-600 font-bold bg-white/20 dark:bg-gray-800/30 hover:bg-white/40 dark:hover:bg-gray-800/50 backdrop-blur-sm transition-all duration-200 min-h-[52px]"
            >
              <BookOpen size={22} />
              <span>Read Article</span>
            </Link>

           
                  <NavLink
  to="/Explore"
  className={({ isActive }) =>
    `${linkStyle} ${isActive ? activeStyle : ""} flex items-center gap-1`
  }
>
<Compass size={18} />
  Explore More
</NavLink>
            <Link 
              to="/writer-signup" 
              onClick={() => setSidebarOpen(false)}
              className="flex items-center justify-center gap-2 p-4 font-bold text-base text-emerald-600 bg-gradient-to-r from-emerald-50/90 to-teal-50/90 dark:from-emerald-900/40 dark:to-teal-900/40 rounded-xl shadow-xl hover:from-emerald-100/95 hover:to-teal-100/95 border-2 border-emerald-200/70 dark:border-emerald-800/60 backdrop-blur-xl transition-all duration-200 min-h-[52px]"
            >
              <Plus size={20} />
              <span>Get Start</span>
            </Link>

            {user && (
              <>
                {user.role === "writer" && (
                  <Link 
                    to="/writer-dashboard" 
                    onClick={() => setSidebarOpen(false)}
                    className="flex items-center gap-3 p-4 text-blue-600 font-semibold bg-white/20 dark:bg-gray-800/30 rounded-xl backdrop-blur-sm hover:bg-white/40 dark:hover:bg-gray-800/50 transition-all duration-200 min-h-[52px]"
                  >
                    <span>Dashboard</span>
                  </Link>
                )}
                <button 
                  onClick={() => {
                    handleLogout();
                    setSidebarOpen(false);
                  }}
                  className="flex items-center justify-center p-4 text-red-500 font-bold bg-white/20 dark:bg-gray-800/30 rounded-xl backdrop-blur-sm hover:bg-white/40 dark:hover:bg-gray-800/50 transition-all duration-200 min-h-[52px]"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
