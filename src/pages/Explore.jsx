import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ChevronLeft, ChevronRight, ArrowRight, Eye } from "lucide-react";
import blogs from "../data/blogs";
import cookingData from "../data/cookingData";
import personalData from "../data/personalData";
import travelData from "../data/travelData";
import { TypeAnimation } from "react-type-animation";
export default function ExplorePage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const POSTS_PER_PAGE = 12;

  const allBlogs = [
    ...blogs.map(item => ({...item, type:"fashion", category: "design", route:`/blog/${item.id}`})),
    ...cookingData.map(item => ({...item, type:"cooking", category: "lifestyle", route:`/cooking/${item.id}`})),
    ...personalData.map(item => ({...item, type:"personal", category: "lifestyle", route:`/personal/${item.id}`})),
    ...travelData.map(item => ({...item, type:"travel", category: "lifestyle", route:`/travel/${item.id}`}))

  ];

  const filtered = allBlogs.filter(post => {
    const matchQuery =
      query === "" || 
      post.title.toLowerCase().includes(query.toLowerCase()) ||
      post.type.toLowerCase().includes(query.toLowerCase()) ||
      post.category?.toLowerCase().includes(query.toLowerCase()) ||
      post.content?.toLowerCase().includes(query.toLowerCase()) ||
      post.description?.toLowerCase().includes(query.toLowerCase());

    const matchFilter =
      filter === "all" ||
      post.category?.toLowerCase() === filter.toLowerCase() ||
      post.type.toLowerCase() === filter.toLowerCase();

    return matchQuery && matchFilter;
  });

  // Pagination
  const totalPages = Math.ceil(filtered.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const currentPosts = filtered.slice(startIndex, startIndex + POSTS_PER_PAGE);

  const goToPage = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);

    if (end - start < maxVisible - 1) {
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  // Category navigation
  const handleCategoryClick = (category) => {
    setFilter(category);
    setCurrentPage(1);
    setQuery("");
  };

  // Category navigation with View All
  const handleCategoryViewAll = (route) => {
    navigate(route);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-slate-900 pt-24 px-4 sm:px-6 lg:px-8">
      
      {/* Hero Header */}
      <div className="text-center py-20 mb-16 max-w-4xl mx-auto">
          
         <TypeAnimation
              sequence={[
                " Discover Amazing Stories!",
                3000,
                "Discover Timeless Style Secrets",
                3000,
                "Elevate Your Personal Style",
                3000
              ]}
              wrapper="h2"
              speed={50}
              repeat={Infinity}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-tight bg-gradient-to-r from-gray-900 to-rose-600 bg-clip-text text-transparent"
            />
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Explore fashion tips, delicious recipes, breathtaking travel adventures, and more.
        </p>
      </div>

      <div className="max-w-7xl mx-auto">
        
       {/* Pure White Transparent Search Bar - No Colors */}
<div className="max-w-7xl mx-auto mb-16">
  <div className="flex flex-col lg:flex-row gap-8 items-center justify-between">
    <div className="relative flex-1 max-w-2xl">
      <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400/80 dark:text-gray-500/80 w-6 h-6 z-10 transition-all duration-300" />
      <input 
        type="text" 
        placeholder="Search titles, content, categories..." 
        value={query} 
        onChange={(e) => setQuery(e.target.value)}
        className="group w-full pl-14 pr-8 py-5 rounded-3xl border-2 border-white/40 dark:border-white/30 bg-white/10 dark:bg-white/5 backdrop-blur-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-400 transition-all duration-500 shadow-2xl hover:shadow-3xl hover:border-white/60 hover:bg-white/20 dark:hover:bg-white/10 focus:border-white/70 focus:ring-4 focus:ring-white/30 focus:bg-white/30 dark:focus:bg-white/15 focus:shadow-3xl focus:shadow-white/20 outline-none z-0"
      />
    </div>
    
    {/* Live Stats */}
    <div className="text-sm text-gray-500 dark:text-gray-400 space-y-1 text-right bg-white/10 dark:bg-white/5 backdrop-blur-xl px-6 py-4 rounded-2xl border border-white/20 dark:border-white/20 transition-all duration-300">
      <div><span className="font-bold text-gray-900 dark:text-white">{filtered.length}</span> results found</div>
      <div>Page <span className="font-bold text-gray-900 dark:text-white">{currentPage}</span> of <span className="font-bold text-gray-900 dark:text-white">{totalPages}</span></div>
    </div>
  </div>
</div>


     {/* Filter Buttons - NEXT TO ALL CATEGORIES */}
<div className="flex flex-col md:flex-row justify-between items-center md:items-center gap-6 mb-12">
  <h2 className="text-3xl font-bold bg-gradient-to-r from-rose-500 to-pink-500 dark:from-pink-400 dark:to-rose-400 bg-clip-text text-transparent">
    {filter === "all" ? "All Articles" : `${filter.toUpperCase()} Articles`}
  </h2>
  
  {/* FULL FILTER BUTTONS */}
  <div className="flex flex-wrap gap-3">
    {[
      { label: "All Categories", value: "all" },
      { label: "Fashion", value: "fashion" },
      { label: "Cooking", value: "cooking" },
      { label: "Travel", value: "travel" },
      { label: "Personal", value: "personal" },
      { label: "Design", value: "design" },
      { label: "Lifestyle", value: "lifestyle" }
    ].map(cat => (
      <button
        key={cat.value}
        onClick={() => handleCategoryClick(cat.value)}
        className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 ${
          filter.toLowerCase() === cat.value.toLowerCase()
            ? "bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-lg shadow-pink-500/25"
            : "bg-white/60 dark:bg-white/20 text-gray-700 dark:text-white border-2 border-white/40 dark:border-white/30 hover:border-pink-200 hover:bg-pink-50/50 dark:hover:bg-rose-500/10"
        }`}
      >
        {cat.label}
      </button>
    ))}
  </div>
</div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-20">
          {currentPosts.length > 0 ? (
            currentPosts.map(post => (
              <Link
                key={post.id}
                to={post.route}
                className="group bg-white dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden border border-white/50 dark:border-gray-700/50 hover:border-blue-200/50"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-48 w-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>
                  
                  {post.category && (
                    <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-900 dark:text-white opacity-0 group-hover:opacity-100 transition-all duration-300">
                      {post.category.toUpperCase()}
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <h3 className="font-black text-xl text-gray-900 dark:text-white line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-3">
                    {post.title}
                  </h3>
                  
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-2 capitalize">
                    {post.type} • {post.date || 'Recent'}
                  </p>
                  
                  {post.description && (
                    <p className="text-gray-600 dark:text-gray-300 line-clamp-2 text-sm leading-relaxed">
                      {post.description}
                    </p>
                  )}
                  
                  <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                    <span className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline transition-colors">
                      Read More →
                    </span>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full text-center py-32">
              <div className="text-6xl mb-6 text-gray-200 dark:text-gray-700">🔍</div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No blogs found</h3>
              <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
                Try different search terms or explore categories above.
              </p>
            </div>
          )}
        </div>

        {/* Pagination - NOW ABOVE CATEGORY CARDS */}
        {totalPages > 1 && (
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-12 border-t border-gray-200 dark:border-gray-700 mb-20">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Showing <span className="font-semibold text-gray-900 dark:text-white">{Math.min(startIndex + 1, filtered.length)}</span>-<span className="font-semibold text-gray-900 dark:text-white">{Math.min(startIndex + POSTS_PER_PAGE, filtered.length)}</span> 
              of <span className="font-semibold text-gray-900 dark:text-white">{filtered.length}</span> results
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="flex items-center gap-2 px-2 py-3 rounded-1xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-500 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <ChevronLeft className="w-2 h-2"/>
                Previous
              </button>

              <div className="flex items-center gap-1">
                {currentPage > 2 && (
                  <>
                    <button onClick={() => goToPage(1)} className="w-5 h-5 flex items-center justify-center rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">1</button>
                    <span className="px-2 text-gray-40">...</span>
                  </>
                )}
                
                {getPageNumbers().map(pageNum => (
                  <button
                    key={pageNum}
                    onClick={() => goToPage(pageNum)}
                    className={`w-5 h-5 flex items-center justify-center rounded-xl font-semibold transition-all duration-200 shadow-sm ${
                      currentPage === pageNum
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25"
                        : "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 hover:shadow-md"
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}
                
                {currentPage < totalPages - 2 && (
                  <>
                    <span className="px-2 text-gray-400">...</span>
                    <button onClick={() => goToPage(totalPages)} className="w-5 h-5 flex items-center justify-center rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">{totalPages}</button>
                  </>
                )}
              </div>

              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="flex items-center gap-2 px-3 py-3 rounded-xl bg-white dark:bg-gray-400 border border-gray-100 dark:border-gray-500 text-gray-500 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md"
              >
                Next
                <ChevronRight className="w-2 h-2"/>
              </button>
            </div>
            
          </div>
        )} {/* Featured Categories - MOVED TO BOTTOM */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12 bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
            Explore Categories
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {/* Fashion */}
            <div className="group bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-900/30 dark:to-pink-900/30 backdrop-blur-xl rounded-3xl p-8 hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border border-rose-200/50 dark:border-rose-800/50">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="text-5xl mb-4">👗</div>
                  <h3 className="text-3xl font-black text-rose-900 dark:text-rose-100 group-hover:text-rose-600 mb-3">
                    Fashion Tips
                  </h3>
                  <p className="text-rose-700 dark:text-rose-300 font-semibold">{blogs.length} articles</p>
                </div>
                <button
                  onClick={() => handleCategoryClick('fashion')}
                  className="flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-white/20 backdrop-blur-sm rounded-xl font-semibold text-gray-900 dark:text-white hover:bg-white hover:shadow-lg transition-all duration-300 group-hover:translate-x-1"
                >
                  <Eye className="w-4 h-4"/>
                  Preview
                </button>
              </div>
              <Link 
                to="/fashion-tips" 
                className="block w-full text-center py-3 px-6 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                View All Fashion →
              </Link>
            </div>

            {/* Cooking */}
            <div className="group bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-orange-900/30 dark:to-yellow-900/30 backdrop-blur-xl rounded-3xl p-8 hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border border-orange-200/50 dark:border-orange-800/50">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="text-5xl mb-4">🍳</div>
                  <h3 className="text-3xl font-black text-orange-900 dark:text-orange-100 group-hover:text-orange-600 mb-3">
                    Cooking Recipes
                  </h3>
                  <p className="text-orange-700 dark:text-orange-300 font-semibold">{cookingData.length} recipes</p>
                </div>
                <button
                  onClick={() => handleCategoryClick('cooking')}
                  className="flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-white/20 backdrop-blur-sm rounded-xl font-semibold text-gray-900 dark:text-white hover:bg-white hover:shadow-lg transition-all duration-300 group-hover:translate-x-1"
                >
                  <Eye className="w-4 h-4"/>
                  Preview
                </button>
              </div>
              <Link 
                to="/cooking-blog" 
                className="block w-full text-center py-3 px-6 bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                View All Recipes →
              </Link>
            </div>

            {/* Travel */}
            <div className="group bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/30 dark:to-teal-900/30 backdrop-blur-xl rounded-3xl p-8 hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border border-emerald-200/50 dark:border-emerald-800/50">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="text-5xl mb-4">✈️</div>
                  <h3 className="text-3xl font-black text-emerald-900 dark:text-emerald-100 group-hover:text-emerald-600 mb-3">
                    Travel Adventures
                  </h3>
                  <p className="text-emerald-700 dark:text-emerald-300 font-semibold">{travelData.length} destinations</p>
                </div>
                <button
                  onClick={() => handleCategoryClick('travel')}
                  className="flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-white/20 backdrop-blur-sm rounded-xl font-semibold text-gray-900 dark:text-white hover:bg-white hover:shadow-lg transition-all duration-300 group-hover:translate-x-1"
                >
                  <Eye className="w-4 h-4"/>
                  Preview
                </button>
              </div>
              <Link 
                to="/travel-blog" 
                className="block w-full text-center py-3 px-6 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                View All Travel →
              </Link>
            </div>

            {/* Personal */}
            <div className="group bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/30 dark:to-indigo-900/30 backdrop-blur-xl rounded-3xl p-8 hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border border-purple-200/50 dark:border-purple-800/50">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="text-5xl mb-4">💭</div>
                  <h3 className="text-3xl font-black text-purple-900 dark:text-purple-100 group-hover:text-purple-600 mb-3">
                    Personal Stories
                  </h3>
                  <p className="text-purple-700 dark:text-purple-300 font-semibold">{personalData.length} stories</p>
                </div>
                <button
                  onClick={() => handleCategoryClick('personal')}
                  className="flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-white/20 backdrop-blur-sm rounded-xl font-semibold text-gray-900 dark:text-white hover:bg-white hover:shadow-lg transition-all duration-300 group-hover:translate-x-1"
                >
                  <Eye className="w-4 h-4"/>
                  Preview
                </button>
              </div>
              <Link 
                to="/personal" 
                className="block w-full text-center py-3 px-6 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                View All Personal →
              </Link>
            </div>
          </div>
        </div>

       
      </div>
    </div>
  );
}
