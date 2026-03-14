import { useState, useEffect, useRef, useCallback } from "react";
import travelData from "../data/travelData"; 

export default function TravelMagazinePage() {
  const [view, setView] = useState("home");
  const [selectedPost, setSelectedPost] = useState(null);
  
  // Hero Slider State
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroSlides = travelData.slice(0, 9);
  const slideInterval = useRef(null);
  
  // Pagination & Search/Filter State
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const postsPerPage = 6;
  
  // Scroll state
  const [scrollY, setScrollY] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const travelBlogs = travelData;

  // Hero Auto-slide
  useEffect(() => {
    slideInterval.current = setInterval(() => {
      setCurrentSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(slideInterval.current);
  }, [heroSlides.length]);

  // Hero Navigation
  const goToSlide = (index) => setCurrentSlide(index);
  const nextSlide = () => setCurrentSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));

  // Navigation helper
  const navigateTo = (newView, post = null) => {
    setView(newView);
    setSelectedPost(post);
    setCurrentPage(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Search & Filter Logic
  const filteredPosts = travelBlogs.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (post.description || "").toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === "all" || post.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  // Pagination Logic
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  // Scroll handler
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Get related posts for article view
  const getRelatedPosts = (post) => {
    return travelBlogs
      .filter(p => p.id !== post.id)
      .slice(0, 3);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#EBDAD5] selection:bg-red-100 overflow-x-hidden">
      {/* Progress Bar */}
      <div 
        className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 z-50 origin-left transition-all duration-300"
        style={{ transform: `scaleX(${(scrollY / (document.body.scrollHeight - window.innerHeight)) || 0})` }}
      />
      
      {/* Background Texture */}
      <div 
        className="fixed inset-0 z-0 pointer-events-none opacity-30"
        style={{ 
          backgroundImage: `url('https://www.transparenttextures.com/patterns/paper-fibers.png')`,
          animation: 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite'
        }}
      />

      {/* Main Content - NO PADDING ON TOP */}
      <main className="w-full relative z-10">
        {/* ================= HOME VIEW ================= */}
        {view === "home" && (
          <>
            {/* ✅ FULL SCREEN HERO - NO GAPS ALL SIDES */}
            <section 
              className="relative h-[100vh] w-screen overflow-hidden -mt-28 mb-24" 
              style={{ 
                height: 'calc(100vh + 7rem)',
                width: '100vw',
                position: 'relative',
                left: '50%',
                top: 0,
                transform: 'translateX(-50%)',
                margin: '-7rem 0 6rem 0',
                padding: 0
              }}
            >
              <div className="absolute inset-0 w-full h-full">
                <div 
                  className="absolute inset-0 w-full h-full"
                  style={{
                    backgroundImage: `url(${heroSlides[currentSlide]?.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: '50% 0%',
                    backgroundRepeat: 'no-repeat',
                    width: '100%',
                    height: '100%',
                    margin: 0,
                    padding: 0,
                    top: 0,
                    left: 0,
                    transform: `scale(${1 + (scrollY * 0.001)})`
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              </div>

              {/* Hero Content */}
              <article 
                className="absolute bottom-10 left-6 right-6 lg:bottom-20 lg:left-12 lg:right-12 bg-white/95 backdrop-blur-xl p-8 lg:p-10 rounded-3xl shadow-2xl border border-white/50 transition-all duration-700 hover:shadow-3xl hover:-translate-y-2 cursor-pointer group max-w-2xl mx-auto z-10"
                onClick={() => navigateTo("article", heroSlides[currentSlide])}
              >
                <div className="h-48 lg:h-56 w-full overflow-hidden rounded-2xl mb-6 group-hover:scale-105 transition-transform duration-500">
                  <img 
                    src={heroSlides[currentSlide]?.image} 
                    alt={heroSlides[currentSlide]?.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <p className="text-xs tracking-[4px] uppercase font-bold text-gray-500 mb-4 animate-slide-in">Featured Story</p>
                <h1 className="text-2xl lg:text-[28px] font-black leading-tight text-gray-900 mb-6 group-hover:scale-105 transition-all" style={{ fontFamily: 'serif' }}>
                  {heroSlides[currentSlide]?.title}
                </h1>
                <button className="px-6 py-3 bg-black text-white rounded-full font-bold text-sm uppercase tracking-widest hover:bg-gray-900 hover:translate-x-2 transition-all flex items-center gap-2 shadow-xl">
                  Read Story →
                </button>
              </article>

              {/* Navigation Controls */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-2xl hover:bg-white hover:scale-110 transition-all z-20"
                style={{ left: 0 }}
                aria-label="Previous slide"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-2xl hover:bg-white hover:scale-110 transition-all z-20"
                style={{ right: 0 }}
                aria-label="Next slide"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
              <nav className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20" aria-label="Slide navigation">
                {heroSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all ${currentSlide === index ? 'bg-white scale-125 shadow-lg' : 'bg-white/50 hover:bg-white hover:scale-110'}`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </nav>
            </section>

            {/* Content Container - PADDING RESTORED AFTER HERO */}
            <div className="px-6 lg:px-24 max-w-7xl mx-auto">
              {/* Latest Stories */}
              <section className="mb-28">
                <div className="flex justify-between items-end mb-12">
                  <div>
                    <p className="text-[12px] tracking-[3px] uppercase font-bold text-gray-500 mb-2">Discovery</p>
                    <h2 className="text-[36px] font-black text-gray-900 leading-none" style={{ fontFamily: 'serif' }}>Latest Stories</h2>
                  </div>
                  <button onClick={() => navigateTo("all")} className="px-8 py-3 bg-white/80 backdrop-blur-sm border border-black/10 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:shadow-xl hover:translate-x-2 transition-all">
                    View All →
                  </button>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
                  {travelBlogs.slice(1, 7).map((post, index) => (
                    <article key={post.id} className="group cursor-pointer hover:-translate-y-4 hover:shadow-2xl transition-all duration-500" onClick={() => navigateTo("article", post)}>
                      <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-white shadow-xl border-[8px] border-white group-hover:rotate-1">
                        <img 
                          src={post.image} 
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          loading="lazy"
                        />
                      </div>
                      <h3 className="text-[22px] font-bold text-gray-900 mt-4 group-hover:scale-105 transition-all">{post.title}</h3>
                    </article>
                  ))}
                </div>
              </section>

              {/* Upcoming Itinerary */}
              <section className="bg-[#6B7045] -mx-6 lg:-mx-24 px-6 lg:px-24 pt-16 pb-12 text-[#FDF8F1] relative">
                <h3 className="text-2xl md:text-3xl font-black text-center mb-12 tracking-tight">Upcoming Itinerary</h3>
                <div className="max-w-3xl mx-auto space-y-6">
                  {travelBlogs.slice(0, 4).map((item, index) => (
                    <article key={item.id} className={`flex items-center justify-between py-6 group hover:bg-white/10 rounded-2xl p-4 transition-all ${index !== 3 ? 'border-b border-[#FDF8F1]/20' : ''}`}>
                      <div className="flex items-start gap-6">
                        <span className="text-5xl font-serif leading-none opacity-90 font-black animate-pulse">{String(index + 1).padStart(2, '0')}</span>
                        <div>
                          <h4 className="text-xl font-black mb-2 group-hover:translate-x-2 transition-all">{item.title}</h4>
                          <p className="text-xs opacity-80 tracking-widest uppercase">{item.date || "2026"}</p>
                        </div>
                      </div>
                      <div className={`w-20 h-16 lg:w-32 lg:h-20 overflow-hidden shadow-2xl rounded-2xl group-hover:scale-110 transition-all ${index % 2 === 0 ? 'rounded-sm' : 'rounded-full'}`}>
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" loading="lazy" />
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          </>
        )}

        {/* ================= ALL STORIES VIEW ================= */}
        {view === "all" && (
          <div className="px-6 lg:px-24 max-w-7xl mx-auto pt-12 pb-24">
            {/* Search & Filter */}
            <div className="mb-16 flex flex-col lg:flex-row gap-4 max-w-2xl mx-auto">
              <input
                type="text"
                placeholder="Search stories..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="flex-1 px-6 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white/80 backdrop-blur-sm"
              />
              <select
                value={filterCategory}
                onChange={(e) => {
                  setFilterCategory(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-6 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white/80 backdrop-blur-sm"
              >
                <option value="all">All Categories</option>
                <option value="nature">Nature</option>
                <option value="adventure">Adventure</option>
                <option value="culture">Culture</option>
                <option value="food">Food</option>
              </select>
            </div>

            <div className="flex flex-col items-center text-center mb-20">
              <p className="text-[12px] tracking-[4px] uppercase font-bold text-gray-400 mb-4">
                {filteredPosts.length} stories found
              </p>
              <h2 className="text-[50px] md:text-[72px] font-black text-gray-900" style={{ fontFamily: 'serif' }}>All Stories</h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16 mb-20">
              {currentPosts.map((post, index) => (
                <article key={post.id} className="group cursor-pointer hover:-translate-y-4 hover:shadow-2xl transition-all duration-500" onClick={() => navigateTo("article", post)}>
                  <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-white shadow-xl border-[8px] border-white">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="text-[20px] font-bold text-gray-900 mt-4 group-hover:scale-105 transition-all">{post.title}</h3>
                </article>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <nav className="flex justify-center items-center gap-4">
                <button 
                  disabled={currentPage === 1} 
                  onClick={() => setCurrentPage(prev => prev - 1)}
                  className="px-6 py-3 text-sm font-bold uppercase tracking-widest disabled:opacity-30 hover:scale-105 transition-all bg-white/80 backdrop-blur-sm rounded-xl shadow-lg"
                >
                  Prev
                </button>
                <div className="flex gap-2">
                  {[...Array(totalPages)].map((_, i) => (
                    <button 
                      key={i} 
                      onClick={() => setCurrentPage(i + 1)}
                      className={`w-10 h-10 rounded-xl text-sm font-bold shadow-lg hover:scale-110 transition-all ${
                        currentPage === i + 1 
                          ? 'bg-black text-white' 
                          : 'bg-white/80 backdrop-blur-sm hover:bg-white'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                <button 
                  disabled={currentPage === totalPages} 
                  onClick={() => setCurrentPage(prev => prev + 1)}
                  className="px-6 py-3 text-sm font-bold uppercase tracking-widest disabled:opacity-30 hover:scale-105 transition-all bg-white/80 backdrop-blur-sm rounded-xl shadow-lg"
                >
                  Next
                </button>
              </nav>
            )}
          </div>
        )}

        {/* ================= ARTICLE VIEW ================= */}
        {view === "article" && selectedPost && (
          <article className="px-6 lg:px-24 max-w-3xl mx-auto pb-24 pt-12">
            <nav className="mb-12">
              <button 
                onClick={() => navigateTo("home")} 
                className="text-xs font-bold uppercase tracking-widest opacity-70 hover:opacity-100 hover:scale-105 transition-all flex items-center gap-2"
              >
                ← Return to Home
              </button>
            </nav>
            
            <header>
              <h1 className="text-[48px] md:text-[64px] font-black leading-[0.9] mb-12 hover:scale-105 transition-all" style={{ fontFamily: 'serif' }}>
                {selectedPost.title}
              </h1>
              <img 
                src={selectedPost.image} 
                alt={selectedPost.title}
                className="w-full h-[500px] object-cover rounded-3xl mb-12 shadow-2xl hover:scale-[1.02] transition-all duration-500"
                loading="lazy"
              />
            </header>

            <div className="prose prose-lg max-w-none">
              <p className="text-[20px] leading-[1.8] text-gray-800 first-letter:text-6xl first-letter:font-black first-letter:mr-4 first-letter:float-left first-letter:mb-4">
                {selectedPost.description}
              </p>
            </div>

            {/* Share Buttons */}
            <div className="flex gap-4 mt-16 mb-12">
              <a href="#" className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold text-sm hover:scale-105 transition-all shadow-lg">📸 Instagram</a>
              <a href="#" className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-bold text-sm hover:scale-105 transition-all shadow-lg">🐦 Twitter</a>
              <a href="#" className="px-4 py-2 bg-green-500 text-white rounded-xl font-bold text-sm hover:scale-105 transition-all shadow-lg">💬 WhatsApp</a>
            </div>

            {/* Related Posts */}
            <section>
              <h2 className="text-2xl font-black mb-8" style={{ fontFamily: 'serif' }}>Related Stories</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {getRelatedPosts(selectedPost).map((post) => (
                  <article key={post.id} className="group cursor-pointer hover:-translate-y-2 transition-all" onClick={() => navigateTo("article", post)}>
                    <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-white shadow-lg border-4 border-white hover:shadow-xl">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform" loading="lazy" />
                    </div>
                    <h3 className="text-lg font-bold mt-3 group-hover:scale-105 transition-all">{post.title}</h3>
                  </article>
                ))}
              </div>
            </section>
          </article>
        )}
      </main>

      {/* Back to Top */}
      <button
        className={`fixed bottom-8 right-8 z-40 bg-white/95 backdrop-blur-xl p-4 rounded-2xl shadow-2xl border hover:bg-white hover:scale-110 hover:rotate-180 transition-all duration-500 ${
          showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>

      {/* ✅ COMPACT + FUNCTIONAL FOOTER */}
<footer className="w-full bg-[#FCF8F1]">
  <section className="bg-[#4A5D23] relative overflow-hidden">
    <div className="w-full h-[120px] md:h-[180px] relative">
      <img 
        src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=1600" 
        alt="Scenic landscape footer"
        className="w-full h-full object-cover opacity-90"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-[#4A5D23]/20 mix-blend-multiply"></div>
    </div>
    <div className="absolute bottom-0 left-0 w-full z-20">
      <svg viewBox="0 0 1440 180" className="w-full h-[30px] md:h-[50px]" preserveAspectRatio="none">
        <path fill="#FCF8F1" d="M0,180 L1440,180 L1440,60 C1250,150 1050,-20 750,90 C450,180 200,30 0,110 L0,180 Z"></path>
      </svg>
    </div>
  </section>
  <div className="pt-6 pb-10 px-4 text-center">
    <div className="max-w-lg mx-auto mb-6">
      <h2 className="text-lg md:text-2xl font-black text-[#1a1a1a] tracking-tight leading-tight" style={{ fontFamily: 'serif' }}>
        Less rush.<br />More wonder.
      </h2>
    </div>
    <div className="flex flex-col items-center gap-4">
      <nav className="flex items-center gap-3 sm:gap-5 text-[9px] uppercase tracking-[0.15em]" aria-label="Navigation">
        <button
          onClick={() => navigateTo("home")}
          className="hover:text-rose-300 transition font-medium cursor-pointer py-1 px-2"
        >
          Home
        </button>
        <button
          onClick={() => navigateTo("all")}
          className="hover:text-rose-300 transition font-medium cursor-pointer py-1 px-2"
        >
          Read Article
        </button>
        <button
          onClick={() => navigateTo("article", travelBlogs[0])}
          className="hover:text-rose-300 transition font-medium cursor-pointer py-1 px-2"
        >
          Get Started
        </button>
      </nav>
      <div className="flex flex-col items-center gap-1">
        <div className="w-10 h-px bg-[#E5E5E5]"></div>
        <p className="text-[8px] font-bold text-[#CCCCCC] uppercase tracking-[0.2em]">The Blogifyy © 2026</p>
      </div>
    </div>
  </div>
</footer>


      <style jsx>{`
        @keyframes slide-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse { 0%, 100% { opacity: 0.3; } 50% { opacity: 0.5; } }
        .animate-slide-in { animation: slide-in-up 0.8s ease-out forwards; }
        .animate-fade-in-up { animation: fade-in-up 1s ease-out forwards; }
      `}</style>
    </div>
  );
}
