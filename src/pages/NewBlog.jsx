//fashion
import { Link } from "react-router-dom";
import { useEffect } from "react";
import blogs from "../data/blogs";
import AOS from "aos";
import "aos/dist/aos.css";
import { TypeAnimation } from "react-type-animation";
import Tilt from "react-parallax-tilt";

export default function PersonalBlogPage() {
  const personalBlogs = blogs.filter((blog) => blog.category === "personal");

  useEffect(() => {
    AOS.init({ 
      duration: 1000,
      once: true,
      offset: 100
    });
  }, []);

  return (
    <div className="relative min-h-screen font-serif">
      {/* ================= SCROLL PROGRESS BAR ================= */}
      <div className="fixed top-0 left-0 h-1 bg-gradient-to-r from-rose-400 via-pink-500 to-rose-500 z-50 shadow-lg transform transition-all duration-300" 
           style={{ width: '0%' }} 
           id="progress-bar"></div>
      
      {/* ================= LAYER 1: FIXED BACKGROUND ================= */}
      <div 
        className="fixed inset-0 z-0 w-full h-full bg-cover bg-center bg-fixed sm:bg-fixed parallax-bg"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/30 to-black/50"></div>
      </div>

      {/* ================= LAYER 2: SCROLLABLE CONTENT ================= */}
      <div className="relative z-10 w-full">
        
        {/* HERO AREA */}
        <header className="h-[100vh] sm:h-[120vh] flex items-center justify-center px-4 sm:px-0" data-aos="fade-down">
          <div className="text-center max-w-6xl mx-auto px-4">
            <div className="inline-block">
              <TypeAnimation
                sequence={[
                  "Let's Create Your Own Style",
                  3000,
                  "Discover Your Fashion Identity", 
                  3000,
                  "Elevate Your Personal Style",
                  3000
                ]}
                wrapper="h1"
                speed={40}
                repeat={Infinity}
                className="text-4xl sm:text-8xl md:text-[5rem] font-black uppercase tracking-tighter text-white drop-shadow-2xl opacity-95 leading-tight bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent"
              />
            </div>
          </div>
        </header>

        {/* ================= MULTI-WAVE HEADER TRANSITION ================= */}
        <div className="relative w-full h-[120px] sm:h-[220px] -mt-[80px] sm:-mt-[160px] overflow-hidden leading-[0]" data-aos="fade-up">
          {/* Layer 1: Soft Background Wave */}
          <svg
            className="absolute bottom-0 w-full h-[100px] sm:h-[160px] fill-white/30"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"></path>
          </svg>

          {/* Layer 2: Main White Wave */}
          <svg
            className="absolute bottom-0 w-full h-[90px] sm:h-[140px] fill-[#fdfcfb]"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
          </svg>
        </div>

        {/* MAIN WHITE CONTENT */}
        <main className="relative bg-[#fdfcfb] pb-12 sm:pb-20 pt-6 sm:pt-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            
            {/* WELCOME CONTENT */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-16 items-start mb-16 sm:mb-32" data-aos="fade-up">
              <h2 className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.8] text-gray-900 bg-gradient-to-r from-gray-900 to-black bg-clip-text text-transparent">
                Welcome to Culinary Haven!
              </h2>
              <div className="pt-4 sm:pt-6">
                <p className="text-gray-400 text-lg sm:text-xl italic border-l-4 border-rose-100 pl-6 sm:pl-8 leading-relaxed">
                  "Surrounded by the vibrant textures of the city, each dish carries a story."
                </p>
                <Link to="/fashion-tips">
                  <button className="mt-6 sm:mt-8 group bg-gradient-to-r from-rose-400 to-pink-500 hover:from-black hover:to-gray-900 text-white px-8 sm:px-12 py-4 sm:py-5 rounded-full font-bold uppercase text-sm sm:text-base tracking-widest shadow-2xl hover:shadow-rose-500/25 transition-all duration-500 transform hover:-translate-y-2 hover:scale-[1.02] active:scale-[0.98]">
                    <span>Explore Fashion Tips</span>
                    <svg className="w-5 h-5 ml-2 inline group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </Link>
              </div>
            </section>

            {/* BIO & GALLERY SECTION */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-16 mb-20 sm:mb-40 items-center" data-aos="fade-right">
              <Tilt glareEnable={true} glareMaxOpacity={0.3} tiltMaxAngleX={15} tiltMaxAngleY={15} scale={1.02} transitionSpeed={800} gyroscope={true}>
                <img 
                  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f" 
                  className="w-full h-[300px] sm:h-[600px] object-cover rounded-[4rem] shadow-2xl group-hover:shadow-rose-500/30 transition-all duration-700" 
                  alt="Founder" 
                />
              </Tilt>
              <div className="space-y-6 sm:space-y-8">
                <h3 className="text-2xl sm:text-4xl font-black uppercase italic tracking-tighter bg-gradient-to-r from-gray-900 to-rose-600 bg-clip-text text-transparent">From Italian Roots to Global Palates</h3>
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed">Born and raised in the vibrant landscape of Italy, my journey with food began in the heart of my family's kitchen.</p>
                <div className="pt-6 sm:pt-10 border-t border-gray-100">
                  <p className="font-serif text-3xl sm:text-5xl italic text-gray-900 leading-none">Isabella Russo</p>
                  <p className="uppercase text-[10px] font-bold tracking-[0.4em] text-rose-400 mt-2 sm:mt-4">Chef & Founder</p>
                </div>
              </div>
            </section>

            {/* ================= AREA OF EXPERTISE SECTION ================= */}
            <section className="max-w-7xl mx-auto mb-24 sm:mb-48 px-4 sm:px-0" data-aos="fade-up">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                {/* Sidebar Menu */}
                <div className="bg-gradient-to-br from-[#b18b8b] to-[#8b5a5a] p-6 sm:p-12 text-white flex flex-col justify-center order-2 md:order-1 rounded-3xl shadow-2xl hover:shadow-rose-500/20 transition-all duration-500 group">
                  <h2 className="text-3xl sm:text-5xl font-bold mb-6 sm:mb-10 leading-tight">Area Of Expertise!</h2>
                  <ul className="space-y-4 sm:space-y-6 text-[10px] sm:text-[11px] uppercase tracking-[0.3em]">
                    {[
                      "Style", "Trending Fashion", "People & Places", "Before-After"
                    ].map((item, idx) => (
                      <li key={idx} className="flex justify-between border-b border-white/30 pb-2 sm:pb-3 cursor-pointer hover:pl-4 hover:scale-[1.02] transition-all duration-300 group/item">
                        {item} <Link to="/fashion-tips"><span className="text-white hover:text-black group-hover/item:translate-x-1 transition-transform">→</span></Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Content Cards with Redirects */}
                <div className="col-span-1 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 order-1 md:order-2">
                  {[
                    {
                      title: "How To Nail Seasonal Trends Without Overdoing It",
                      desc: "Discover timeless pieces that effortlessly elevate your look.",
                      img: "https://images.unsplash.com/photo-1483985988355-763728e1935b"
                    },
                    {
                      title: "5 Wardrobe Essentials Every Woman Should Own",
                      desc: "Practical tips to seamlessly incorporate these must-haves.",
                      img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
                    }
                  ].map((card, idx) => (
                    <Tilt key={idx} glareEnable={true} glareMaxOpacity={0.2} tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.05} gyroscope={true}>
                      <Link to="/fashion-tips" className="block group cursor-pointer hover:shadow-[0_35px_80px_rgba(177,139,139,0.3)] transition-all duration-700 rounded-3xl overflow-hidden bg-white/80 backdrop-blur-sm">
                        <div className="overflow-hidden h-56 sm:h-72 shadow-xl">
                          <img
                            src={card.img}
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                            alt={card.title}
                          />
                        </div>
                        <div className="p-6 sm:p-8">
                          <h4 className="text-xl sm:text-2xl font-bold mb-3 group-hover:text-[#b18b8b] transition-all duration-300 leading-tight">
                            {card.title}
                          </h4>
                          <p className="text-gray-500 text-sm italic mb-6 opacity-90">{card.desc}</p>
                          <div className="inline-flex items-center text-[10px] uppercase tracking-[0.3em] font-black border-b border-black pb-2 group-hover:text-[#b18b8b] group-hover:border-[#b18b8b] transition-all duration-300 hover:pl-2">
                            Read More 
                            <span className="ml-3 transform transition-transform group-hover:translate-x-3">→</span>
                          </div>
                        </div>
                      </Link>
                    </Tilt>
                  ))}
                </div>
              </div>
            </section>

            {/* FEATURED STORY */}
            <section className="max-w-7xl mx-auto mb-32 px-4" data-aos="fade-left">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <Tilt glareEnable={true} glareMaxOpacity={0.3}>
                  <img
                    src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1"
                    className="rounded-3xl shadow-2xl w-full h-[420px] object-cover hover:shadow-rose-500/30 transition-all duration-700 hover:scale-[1.02]"
                    alt="Featured Story"
                  />
                </Tilt>
                <div className="space-y-6">
                  <span className="uppercase text-sm tracking-widest text-rose-400 font-bold">Featured Story</span>
                  <h2 className="text-4xl sm:text-5xl font-black leading-tight bg-gradient-to-r from-gray-900 to-black bg-clip-text text-transparent">
                    My Journey Into Personal Styling
                  </h2>
                  <p className="text-gray-600 text-lg leading-relaxed">Discover how personal fashion evolves through experiences, travel, and creativity.</p>
                  <Link to="/blogs/1">
                    <button className="group bg-gradient-to-r from-black to-gray-900 text-white px-8 py-4 rounded-full hover:from-rose-400 hover:to-pink-500 font-bold uppercase tracking-wider shadow-2xl hover:shadow-rose-500/25 transition-all duration-500 transform hover:-translate-y-2 hover:scale-[1.05]">
                      Read Story <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
                    </button>
                  </Link>
                </div>
              </div>
            </section>

            {/* PERSONAL STYLE STORIES */}
            <section className="max-w-7xl mx-auto px-4 mb-24 sm:mb-48" data-aos="fade-up">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 sm:mb-20 gap-4">
                <h3 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter italic bg-gradient-to-r from-gray-900 to-rose-600 bg-clip-text text-transparent">
                  Personal Style Stories
                </h3>
                <div className="flex gap-2 sm:gap-4">
                  <button className="w-12 h-12 border-2 border-gray-200 rounded-full text-lg font-bold hover:bg-rose-50 hover:scale-110 transition-all duration-300">←</button>
                  <button className="w-12 h-12 border-2 border-gray-200 rounded-full text-lg font-bold hover:bg-rose-50 hover:scale-110 transition-all duration-300">→</button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-14 mb-12">
                {[
                  { title: "Street Shopping Tips", date: "July 12, 2026", img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80" },
                  { title: "Office Grooming Tips", date: "Aug 05, 2026", img: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796" },
                  { title: "Quick Eye Makeup", date: "Sept 14, 2026", img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9" }
                ].map((post, idx) => (
                  <div key={idx} className="group relative overflow-hidden rounded-2xl shadow-2xl hover:shadow-rose-500/30 transition-all duration-700 hover:-translate-y-4" data-aos="zoom-in" data-aos-delay={idx * 200}>
                    <div className="overflow-hidden aspect-[3/4]">
                      <img src={post.img} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Blog" />
                    </div>
                    <div className="bg-white p-6 sm:p-10 relative z-20 border-b-8 border-rose-50">
                      <span className="text-[9px] uppercase tracking-[0.3em] text-rose-400 font-bold">{post.date}</span>
                      <h3 className="text-xl sm:text-2xl font-bold mt-3 mb-6 leading-tight text-gray-900">{post.title}</h3>
                      <button className="text-[10px] uppercase tracking-[0.5em] font-black border-b-2 border-black pb-2 hover:text-rose-400 hover:border-rose-400 transition-all duration-300">Read Story</button>
                    </div>
                  </div>
                ))}
              </div>

              {/* FEATURED BLOG CARDS */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-y-16 sm:gap-y-32 gap-x-6 sm:gap-x-12">
                {personalBlogs.slice(0, 3).map((post, idx) => (
                  <Tilt key={post.id} glareEnable={true} glareMaxOpacity={0.25} tiltMaxAngleX={12} tiltMaxAngleY={12} gyroscope={true} data-aos="fade-up" data-aos-delay={idx * 300}>
                    <Link to={`/blog/${post.id}`} className="block group hover:shadow-[0_30px_70px_rgba(244,114,182,0.25)] transition-all duration-700 rounded-3xl overflow-hidden bg-white">
                      <div className="overflow-hidden aspect-[4/5] shadow-2xl">
                        <img src={post.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-115" alt={post.title} />
                      </div>
                      <div className="bg-[#fdf4f2] p-6 sm:p-8 relative z-20 border-t-4 border-rose-100 group-hover:bg-white transition-all duration-500">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-rose-400 font-bold">{post.date}</span>
                        <h3 className="text-lg sm:text-xl font-semibold mt-3 mb-4 leading-tight text-gray-900 group-hover:text-rose-600 transition-colors">{post.title}</h3>
                        <div className="text-[10px] uppercase tracking-[0.3em] font-black border-b border-black pb-2 group-hover:text-rose-500 group-hover:border-rose-500 transition-all duration-300 hover:pl-2">Read Story <span className="ml-2 inline transform transition-transform group-hover:translate-x-2">→</span></div>
                      </div>
                    </Link>
                  </Tilt>
                ))}
              </div>
            </section>

            {/* NEWSLETTER */}
            <section className="bg-gradient-to-br from-rose-50 to-pink-50 py-20 text-center rounded-3xl mb-10 max-w-6xl mx-auto px-6 shadow-2xl" data-aos="zoom-in">
              <h2 className="text-4xl sm:text-5xl font-black mb-6 bg-gradient-to-r from-gray-900 via-rose-600 to-pink-500 bg-clip-text text-transparent">
                Join My Style Newsletter
              </h2>
              <p className="text-gray-600 mb-8 text-lg max-w-2xl mx-auto leading-relaxed">Get weekly fashion inspiration and style tips delivered straight to your inbox.</p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-6 py-4 rounded-full border-2 border-gray-200 w-full sm:w-80 outline-none focus:ring-4 focus:ring-rose-300 focus:border-transparent shadow-lg transition-all duration-300 hover:shadow-xl"
                />
                <button className="group bg-gradient-to-r from-black to-gray-900 text-white px-8 py-4 rounded-full hover:from-rose-400 hover:to-pink-500 font-bold uppercase tracking-wider shadow-2xl hover:shadow-rose-500/25 transition-all duration-500 transform hover:-translate-y-1 hover:scale-[1.05] whitespace-nowrap">
                  Subscribe Now
                </button>
              </div>
            </section>
          </div>

          {/* ================= CLIENT LOVE ================= */}
          <section className="relative bg-gradient-to-br from-[#f3ebe6] to-rose-50 py-16 sm:py-32 mb-24 sm:mb-48 overflow-hidden px-4" data-aos="fade-up">
            <div className="max-w-5xl mx-auto text-center relative z-10">
              <p className="text-[10px] uppercase tracking-[0.6em] text-gray-500 mb-6 font-bold">Client Love</p>
              <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-black to-transparent mx-auto mb-10"></div>
              <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black mb-12 text-gray-900 tracking-tighter leading-tight bg-gradient-to-r from-gray-900 to-black bg-clip-text text-transparent">
                Style That Speaks For Itself
              </h2>
              <p className="text-lg sm:text-xl text-gray-600 italic leading-relaxed mb-14 max-w-3xl mx-auto px-4">
                "K.A.R.A. completely transformed the way I see fashion. Her guidance helped me discover my personal style — now I feel confident and put-together every single day."
              </p>
              <div className="flex flex-col items-center animate-float">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden mb-4 border-8 border-white shadow-2xl hover:scale-110 transition-transform duration-300">
                  <img
                    src="https://i.pravatar.cc/150?u=fashion"
                    className="w-full h-full object-cover"
                    alt="Melissa R"
                  />
                </div>
                <p className="font-bold text-lg tracking-tight text-gray-900">Melissa R.</p>
                <p className="text-[10px] uppercase tracking-widest text-rose-500 font-bold mt-1">Creative Director</p>
              </div>
            </div>

            {/* BOTTOM WAVE */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
              <svg viewBox="0 0 1440 150" className="w-full h-20 sm:h-28" preserveAspectRatio="none">
                <path d="M0,64L60,69.3C120,75,240,85,360,80C480,75,600,53,720,58.7C840,64,960,96,1080,101.3C1200,107,1320,85,1380,74.7L1440,64V150H0Z" fill="#fdfcfb"></path>
              </svg>
            </div>
          </section>
        </main>

        {/* FOOTER */}
        <footer className="relative text-white pt-12 sm:pt-16" data-aos="fade-up">
          {/* Wave transition */}
          <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] transform -translate-y-[98%] z-20">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[80px] sm:h-[110px] fill-white/20 rotate-180">
              <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" />
            </svg>
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute top-0 left-0 block w-full h-[70px] sm:h-[100px] fill-[#fdfcfb] rotate-180">
              <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" />
            </svg>
          </div>

          <div className="py-8 sm:py-12 px-6 sm:px-12 bg-gradient-to-r from-gray-900/90 to-black/80 backdrop-blur-md border-t-4 border-white/20">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6 text-center sm:text-left">
              <div className="text-xl sm:text-2xl font-black tracking-[0.3em] uppercase bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                BLOGIFYY
              </div>
              <div className="flex flex-wrap gap-6 sm:gap-8 text-sm uppercase tracking-[0.15em] font-semibold">
                <Link to="/" className="hover:text-rose-300 transition-all duration-300 hover:scale-105">Home</Link>
                <Link to="/personal-blog" className="hover:text-rose-300 transition-all duration-300 hover:scale-105">Read Article</Link>
                <Link to="/writer-signup" className="hover:text-rose-300 transition-all duration-300 hover:scale-105">Get Started</Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
