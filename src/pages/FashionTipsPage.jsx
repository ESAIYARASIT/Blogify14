import React, { useEffect } from 'react';
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { TypeAnimation } from "react-type-animation";
import Tilt from "react-parallax-tilt";

const FashionTipsPage = () => {
  useEffect(() => {
    AOS.init({ 
      duration: 1000,
      once: true,
      offset: 100
    });
  }, []);

  return (
    <div className="relative bg-[#fdfcfb] min-h-screen pt-20 font-serif overflow-hidden">
      {/* ================= SCROLL PROGRESS BAR ================= */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-rose-400 via-pink-500 to-rose-500 z-50 shadow-lg transform transition-all duration-300" 
        style={{ width: '0%' }} 
        id="progress-bar"
      />

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        {/* WELCOME CONTENT */}
        <section className="grid md:grid-cols-2 gap-16 items-start mb-32" data-aos="fade-up">
          <div className="pt-8 md:pt-0">
            <TypeAnimation
              sequence={[
                "Welcome to My Fashion Haven!",
                3000,
                "Discover Timeless Style Secrets",
                3000,
                "Elevate Your Personal Style",
                3000
              ]}
              wrapper="h2"
              speed={50}
              repeat={Infinity}
              className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.8] text-gray-900 bg-gradient-to-r from-gray-900 to-black bg-clip-text text-transparent drop-shadow-2xl"
            />
          </div>
          <div className="pt-6 space-y-6" data-aos="fade-left" data-aos-delay="200">
            <p className="text-gray-400 text-xl italic border-l-4 border-rose-100 pl-8 leading-relaxed">
              "Surrounded by the vibrant textures of the city, each silhouette carries a story."
            </p>
            <Link to="/new-blog">
              <button className="group bg-gradient-to-r from-rose-400 to-pink-500 hover:from-black hover:to-gray-900 text-white px-12 py-5 rounded-full font-bold uppercase text-sm tracking-widest shadow-2xl hover:shadow-rose-500/25 transition-all duration-500 transform hover:-translate-y-2 hover:scale-[1.05] active:scale-[0.98]">
                <span>Back to Home</span>
                <svg className="w-5 h-5 ml-3 inline group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            </Link>
          </div>
        </section>

        {/* 4-IMAGE GRID WITH TILT */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-20 lg:mb-40" data-aos="fade-up" data-aos-delay="100">
          {[
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f",
            "https://images.unsplash.com/photo-1529139513055-119797896c02",
            "https://images.unsplash.com/photo-1496747611176-843222e1e57c",
            "https://images.unsplash.com/photo-1509631179647-0177331693ae"
          ].map((imgSrc, idx) => (
            <Tilt 
              key={idx} 
              glareEnable={true} 
              glareMaxOpacity={0.3} 
              tiltMaxAngleX={15} 
              tiltMaxAngleY={15} 
              scale={1.05} 
              transitionSpeed={800} 
              gyroscope={true}
              className="group hover:shadow-[0_30px_60px_rgba(244,114,182,0.3)] transition-all duration-700 rounded-3xl overflow-hidden shadow-2xl hover:shadow-rose-500/40"
             
            >
              <div className="h-[350px] sm:h-[400px] overflow-hidden bg-gradient-to-br from-gray-50 to-white">
                <img 
                  src={imgSrc} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" 
                  alt={`Fashion ${idx + 1}`} 
                />
              </div>
            </Tilt>
          ))}
        </section>

        {/* NUMBERED SERVICES */}
        <section className="grid md:grid-cols-3 gap-12 mb-40 border-t border-gray-100 pt-20 lg:pt-32" data-aos="fade-up">
          {[
            { num: "01", title: "Style Coaching", desc: "Get one-on-one guidance to uncover your unique style." },
            { num: "02", title: "Wardrobe Edit", desc: "Refresh your closet by keeping what works." },
            { num: "03", title: "Outfit Planning", desc: "Create effortless looks for every occasion." }
          ].map((service, idx) => (
            <div 
              key={idx} 
              className="group p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-white to-gray-50/50 hover:bg-gradient-to-r hover:from-rose-50 hover:to-pink-50 border border-gray-100 hover:border-rose-200 shadow-xl hover:shadow-2xl hover:shadow-rose-200/25 transition-all duration-700 hover:-translate-y-4 cursor-pointer" 
              
            >
              <div className="flex items-baseline gap-6 sm:gap-8 mb-6 pb-4 border-b border-rose-50 group-hover:border-rose-200 transition-colors">
                <span className="text-5xl sm:text-6xl font-serif text-rose-100 italic group-hover:text-rose-400 transition-all duration-500 drop-shadow-lg group-hover:scale-110">{service.num}</span>
                <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter bg-gradient-to-r from-gray-900 to-black bg-clip-text text-transparent group-hover:scale-[1.02] transition-transform">{service.title}</h3>
              </div>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed pl-2 opacity-90 group-hover:text-gray-800 transition-colors">{service.desc}</p>
            </div>
          ))}
        </section>

        {/* ================= DAILY STYLE TIPS ================= */}
        <section className="mb-40 lg:mb-60" data-aos="fade-up">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 sm:mb-24 border-b border-gray-200 pb-8 lg:pb-12" data-aos="fade-down">
            <div>
              <p className="text-rose-400 text-[11px] sm:text-[12px] uppercase tracking-[0.4em] font-black mb-4">The Archive</p>
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-tight bg-gradient-to-r from-gray-900 to-rose-600 bg-clip-text text-transparent">
                Daily Style Tips
              </h2>
            </div>
          </div>

          <div className="grid gap-8 sm:gap-10 lg:gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "The Rule of Three", tag: "Accessorizing", img: "https://images.unsplash.com/photo-1537832816519-689ad163238b?auto=format&fit=crop&w=800&q=80", desc: "Balance every outfit with three key elements for effortless elegance." },
              { title: "Investment Silk", tag: "Textiles", img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80", desc: "Elevate basics instantly with one luxurious silk piece." },
              { title: "Monochrome Magic", tag: "Color Theory", img: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80", desc: "Dress in tonal layers to create a sleek elongated silhouette." },
              { title: "Layering 101", tag: "Styling", img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80", desc: "Play with lengths and textures to add depth to simple outfits." },
              { title: "Power Blazers", tag: "Wardrobe", img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80", desc: "A structured blazer transforms casual into confident." },
              { title: "Neutral Palette", tag: "Color Theory", img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80", desc: "Beige, ivory and taupe create timeless sophistication." },
              { title: "Statement Bags", tag: "Accessories", img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80", desc: "Let your handbag be the conversation starter." },
              { title: "Weekend Chic", tag: "Casual", img: "https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=800&q=80", desc: "Relaxed denim paired with polished pieces equals effortless cool." },
              { title: "Elegant Evenings", tag: "Occasion", img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80", desc: "Choose sleek silhouettes and minimal accessories for night glamour." }
            ].map((item, index) => (
              <Tilt 
                key={index} 
                glareEnable={true} 

                gyroscope={true}
                className="group bg-gradient-to-br from-white to-gray-50/70 rounded-3xl overflow-hidden shadow-xl hover:shadow-rose-500/30 hover:shadow-2xl transition-all duration-700 hover:-translate-y-3 cursor-pointer border border-gray-100 hover:border-rose-200 backdrop-blur-sm hover:bg-white"
                data-aos="fade-up"
               
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover "
                  />
                  <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-xl px-4 py-2 text-[10px] sm:text-[11px] font-black uppercase tracking-widest shadow-lg border border-white/50 group-hover:scale-110 transition-all duration-300">
                    {item.tag}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 "></div>
                </div>

                <div className="p-8 sm:p-10 flex flex-col flex-grow">
                  <h4 className="text-xl sm:text-2xl lg:text-2xl font-black mb-4 uppercase tracking-tight bg-gradient-to-r from-gray-900 to-rose-600 bg-clip-text text-transparent group-hover:scale-[1.02] transition-transform">
                    {item.title}
                  </h4>
                  <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-8 flex-grow ">
                    {item.desc}
                  </p>
                  <button className="self-start text-[11px] sm:text-[12px] font-black uppercase tracking-[0.4em] border-b-2 border-rose-300 pb-2 group-hover:border-rose-500 group-hover:text-rose-500 transition-all duration-400 hover:pl-4 transform hover:translate-x-2">
                    View Detail <span className="ml-2 inline transform transition-transform group-hover:translate-x-2">→</span>
                  </button>
                </div>
              </Tilt>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default FashionTipsPage;
