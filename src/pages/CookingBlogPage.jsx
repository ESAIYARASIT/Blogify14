import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import cookingData from "../data/cookingData";

export default function CookingBlogPage() {
  // Navigation State
  const [view, setView] = useState('home');
  const [filter, setFilter] = useState('all');
  const [favorites, setFavorites] = useState([]);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [email, setEmail] = useState('');
  const [scrollY, setScrollY] = useState(0);
  
  const recipes = cookingData.filter((item) => item.category === "recipe");
  const tips = cookingData.filter((item) => item.category === "tip");

  // Scroll handler for parallax
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navigation Handlers
  const handleViewAbout = useCallback(() => {
    setView('about');
    window.scrollTo(0, 0);
  }, []);

  const handleGoHome = useCallback(() => {
    setView('home');
    window.scrollTo(0, 0);
  }, []);

  const toggleFavorite = (recipeId) => {
    setFavorites(prev => 
      prev.includes(recipeId) 
        ? prev.filter(id => id !== recipeId)
        : [...prev, recipeId]
    );
  };

  const handleSubscribe = () => {
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => setIsSubscribed(false), 3000);
      setEmail('');
    }
  };

  const filteredRecipes = recipes.filter(recipe => 
    filter === 'all' || recipe.tags?.includes(filter)
  );

  return (
    <div className="bg-gradient-to-br from-[#f8f5f2] to-[#f0ede8] min-h-screen font-sans text-[#2d2d2d] overflow-x-hidden">
      {/* Floating particles */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="w-2 h-2 bg-orange-300/30 rounded-full absolute"
            style={{
              left: `${10 + i * 7}%`,
              top: `${5 + i * 8}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.7, 0.3],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 6 + i,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {view === 'home' ? (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
          >
            {/* ================= HERO SECTION WITH PARALLAX ================= */}
            <div className="relative h-screen max-h-[850px] w-screen overflow-hidden -mt-16">
              <motion.div
                className="absolute inset-0"
                style={{
                  transform: `translateY(${scrollY * 0.4}px) scale(${1 + scrollY * 0.0003})`
                }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d" 
                  alt="Hero" 
                  className="w-full h-full object-cover object-center" 
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              
              {/* Hero Content */}
              <motion.div 
                className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-4 sm:px-6 py-8 z-10"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3 }}
              >
                <motion.h1 
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-6 sm:mb-8 tracking-tight uppercase leading-tight"
                  animate={{ 
                    scale: [1, 1.02, 1],
                    y: [0, -15, 0]
                  }}
                  transition={{ 
                    duration: 4, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                >
                  Unleash Culinary Excellence
                </motion.h1>
                <motion.p 
                  className="max-w-xl text-lg sm:text-xl opacity-90 mb-8 leading-relaxed px-4"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  Explore a world of flavors and handcrafted recipes.
                </motion.p>
                <motion.button 
                  className="group relative bg-gradient-to-r from-orange-500 to-orange-600 px-8 sm:px-10 py-4 sm:py-5 rounded-3xl font-black text-sm sm:text-base uppercase shadow-2xl hover:shadow-orange-500/50 overflow-hidden"
                  initial={{ opacity: 0, scale: 0.9, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  whileHover={{ 
                    scale: 1.05, 
                    y: -5,
                    boxShadow: "0 20px 40px rgba(255, 107, 84, 0.4)"
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative z-10">Explore Recipes</span>
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-700 opacity-0 group-hover:opacity-100"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.4 }}
                  />
                  <motion.div 
                    className="absolute -inset-2 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 rounded-3xl blur opacity-75 group-hover:opacity-100 transition-all duration-300"
                  />
                </motion.button>
              </motion.div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-6 py-24">
              {/* Filters with search */}
              <motion.div 
                className="flex flex-col lg:flex-row gap-4 justify-center items-center mb-20"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <motion.div 
                  className="relative flex-1 max-w-md"
                  initial={{ scale: 0.9 }}
                  whileInView={{ scale: 1 }}
                >
                  <input 
                    type="text"
                    placeholder="🔍 Search recipes..."
                    className="w-full px-6 py-4 rounded-3xl border-2 border-gray-200 focus:border-orange-400 focus:outline-none text-lg bg-white/80 backdrop-blur-sm shadow-xl transition-all duration-300"
                    onChange={(e) => console.log('Search:', e.target.value)}
                  />
                  <motion.div 
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                  >
                    🔍
                  </motion.div>
                </motion.div>
                
                <div className="flex flex-wrap gap-2 justify-center">
                  {['all', 'breakfast', 'lunch', 'dinner', 'dessert', 'vegan'].map((tag) => (
                    <motion.button
                      key={tag}
                      onClick={() => setFilter(tag)}
                      className={`px-6 py-3 rounded-2xl text-sm font-bold uppercase transition-all shadow-md ${
                        filter === tag 
                          ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-orange-500/25' 
                          : 'bg-white/70 hover:bg-white border border-gray-200 hover:shadow-lg hover:-translate-y-1'
                      }`}
                      whileHover={{ scale: 1.05, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {tag === 'all' ? 'All' : tag.charAt(0).toUpperCase() + tag.slice(1)}
                    </motion.button>
                  ))}
                </div>
              </motion.div>

              {/* Palette & Featured Grid - ORIGINAL + ENHANCED */}
              <div className="grid md:grid-cols-12 gap-10 mb-24">
                <motion.div 
                  className="md:col-span-4 bg-gradient-to-br from-[#c2e4fb] to-[#a8d5f0] rounded-[2rem] p-10 flex flex-col justify-between shadow-2xl hover:shadow-orange-500/20 transition-all duration-500 group"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  whileHover={{ 
                    y: -10, 
                    rotateX: 3,
                    scale: 1.02
                  }}
                >
                  <div>
                    <motion.span 
                      className="inline-block bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-4 shadow-lg"
                      
                    >
                      Explore
                    </motion.span>
                    <motion.h2 
                      className="text-4xl font-black mt-2 mb-6 group-hover:text-orange-600 transition-colors"
                     
                    >
                      OUR DIVERSE PALETTE
                    </motion.h2>
                    <p className="text-gray-700 text-sm mb-8 leading-relaxed">Curated selection for every palate.</p>
                    <motion.button 
                      className="border-4 border-black px-8 py-3 rounded-3xl text-sm font-black uppercase bg-white hover:bg-black hover:text-white shadow-2xl transition-all duration-300 relative overflow-hidden"
                      
                    >
                      See More →
                      <div className="absolute inset-0 bg-black opacity-0 hover:opacity-100 transition-opacity duration-300" />
                    </motion.button>
                  </div>
                  <ul className="mt-12 space-y-4 font-bold uppercase text-sm">
                    {['Breakfast', 'Lunch', 'Dinner', 'Dessert'].map((cat, i) => (
                      <motion.li 
                        key={cat} 
                        className="flex justify-between items-center border-b border-black/20 pb-3 cursor-pointer group/item hover:text-orange-600 transition-all duration-300 hover:bg-orange-50 hover:rounded-xl px-2 py-1"
                        
                      >
                        <span>{cat}</span>
                        <motion.span className="text-2xl group-hover/item:scale-110">{['🍳','🍲','🍽️','🍰'][i]}</motion.span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div className="md:col-span-8" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
                  
                    Featured Recipes
                  
                  <div className="grid grid-cols-2 lg:grid-cols-2 gap-2">
                    {recipes.slice(0, 2).map((recipe, index) => (
                      <motion.article 
                        key={recipe.id}
                        className="bg-white/80 backdrop-blur-sm rounded-3xl overflow-hidden shadow-xl group cursor-pointer border border-white/50 hover:border-orange-300/50 transition-all duration-500 relative"
                       
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 + index * 0.15 }}
                        
                      >
                        {/* Heart favorite button */}
                        <motion.button
                          className="absolute top-4 right-4 z-20 bg-white/90 rounded-full p-2 shadow-lg opacity-0 group-hover:opacity-100 "
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(recipe.id);
                          }}
                          
                          
                        >
                          <motion.div>
                          
                          </motion.div>
                        </motion.button>

                        <div className="overflow-hidden h-56 lg:h-64">
                          <motion.img 
                            src={recipe.image} 
                            alt={recipe.title}
                            
                          />
                        </div>
                        
                        <div className="p-8">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-500">
                              <span>{recipe.time}</span>
                              <span>•</span>
                              <span className="flex text-yellow-400 text-sm">⭐⭐⭐⭐⭐</span>
                              <span>({recipe.rating || 4.8})</span>
                            </div>
                          </div>
                          <h3 className="font-black text-xl lg:text-2xl mb-4 leading-tight line-clamp-2 group-hover:text-orange-600 transition-colors">{recipe.title}</h3>
                          
                          {/* Recipe metadata */}
                          <div className="flex flex-wrap gap-3 mb-6 text-xs text-gray-500 uppercase tracking-wider font-medium">
                            <span className="px-3 py-1 bg-orange-100 rounded-full">👥 {recipe.servings || 4}</span>
                            <span className="px-3 py-1 bg-blue-100 rounded-full">{recipe.difficulty || 'Easy'}</span>
                            <span className="px-3 py-1 bg-green-100 rounded-full">🥗 {recipe.tags?.join(', ') || 'Vegan'}</span>
                          </div>
                          
                          <motion.button 
                            className="w-full text-lg font-black uppercase border-2 border-black bg-white hover:bg-black hover:text-white py-3 px-6 rounded-2xl shadow-xl  overflow-hidden relative group/recipe"
                            whileHover={{ 
                              
                              x: 8,
                              backgroundColor: '#000',
                              color: '#fff'
                            }}
                           
                          >
                            <span className="relative z-10 flex items-center justify-center gap-2">
                              View Recipe  
                            </span>
                            <motion.div 
                              className="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-600 opacity-0 group-hover/recipe:opacity-20"
                              
                            />
                          </motion.button>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* ORIGINAL SECTIONS WITH ENHANCED ANIMATIONS - KEPT INTACT */}
              <div className="grid md:grid-cols-2 gap-10 mb-24 items-center">
                <motion.div 
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="group"
                >
                  <motion.span 
                    className="inline-block bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-full text-xs font-bold uppercase mb-6 shadow-lg hover:scale-110 transition-transform"
                    
                  >
                    About Us
                  </motion.span>
                  <h2 className="text-5xl font-black mb-8 uppercase tracking-tighter bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent group-hover:from-orange-600 group-hover:to-orange-400 transition-all duration-500">
                    Our Culinary Chronicle
                  </h2>
                  <p className="text-gray-600 mb-8 text-lg leading-relaxed">Our journey is crafted with dedication and creativity.</p>
                  <motion.button 
                    onClick={handleViewAbout}
                    className="bg-gradient-to-r from-black to-gray-900 text-white px-10 py-4 rounded-3xl text-sm font-black uppercase shadow-2xl hover:shadow-black/30 hover:scale-105 transition-all duration-300 relative overflow-hidden"
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    explore more here →
                  </motion.button>
                </motion.div>
                <div className="grid grid-cols-2 gap-6 h-[450px]">
                  <motion.img 
                    className="rounded-3xl w-full h-full object-cover shadow-2xl hover:shadow-orange-500/30 cursor-pointer group"
                    src="https://images.unsplash.com/photo-1556910103-1c02745aae4d" 
                    alt="1"
                    
                  />
                  <motion.img 
                    className="rounded-3xl w-full h-full object-cover shadow-2xl hover:shadow-orange-500/30 cursor-pointer group"
                    src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f" 
                    alt="2"
                    
                  />
                </div>
              </div>

              {/* Tips & Tricks - ORIGINAL + ENHANCEMENTS */}
              <motion.section 
                className="py-24 border-t border-gray-200"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
              >
                <motion.h2 
                  className="text-6xl font-black uppercase mb-16 text-center bg-gradient-to-r from-gray-900 via-gray-800 to-orange-600 bg-clip-text text-transparent"
                  initial={{ y: 60, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1 }}
                >
                  OUR ESSENTIAL COOKING TIPS
                </motion.h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                  {tips.slice(0, 9).map((tip, index) => (
                    <motion.div 
                      key={tip.id}
                      className="bg-white/70 backdrop-blur-sm rounded-[2.5rem] overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-orange-400/20 border border-white/50 group cursor-pointer transition-all duration-500 flex flex-col h-full"
                      initial={{ opacity: 0, y: 60 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      
                    >
                      <div className="overflow-hidden h-64">
                        <motion.img 
                          src={tip.image} 
                          alt={tip.title}
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                          
                        />
                      </div>
                      <div className="p-10 flex-1 flex flex-col">
                        <motion.h3 
                          className="font-black text-2xl mb-6 uppercase leading-tight group-hover:text-orange-600 transition-colors"
                          whileHover={{ scale: 1.02 }}
                        >
                          {tip.title}
                        </motion.h3>
                        <p className="text-gray-600 mb-8 flex-1 line-clamp-4 leading-relaxed">{tip.description}</p>
                        <motion.button 
                          className="text-lg font-black uppercase px-8 py-4 border-2 border-black rounded-2xl hover:bg-black hover:text-white shadow-xl w-fit transition-all duration-400 self-start group/tip"
                          whileHover={{ 
                            scale: 1.05, 
                            x: 10,
                            backgroundColor: '#000',
                            color: '#fff'
                          }}
                          whileTap={{ scale: 0.95 }}
                        >
                          Read More <span className="ml-2">&rarr;</span>
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.section>

              {/* Subscribe - ORIGINAL + ENHANCED */}
              <motion.div
                className="bg-gradient-to-br from-[#ff6b54] via-orange-500 to-orange-600 rounded-[4rem] p-12 sm:p-16 lg:p-24 text-center text-white shadow-2xl mx-8 sm:mx-0 mb-24 relative overflow-hidden"
                initial={{ scale: 0.95, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                whileHover={{ scale: 1.02 }}
              >
                {/* Animated background elements */}
                <motion.div 
                  className="absolute top-10 left-10 w-24 h-24 bg-white/10 rounded-full blur-xl"
                />
                <motion.div 
                  className="absolute bottom-10 right-10 w-32 h-32 bg-white/5 rounded-full blur-2xl"
                  
                 
                />
                
                <motion.div className="relative z-10">
                  <motion.h2 
                    className="text-4xl sm:text-5xl lg:text-6xl font-black mb-8 leading-tight"
                    
                  >
                    JOIN THE FUN<br className="hidden md:block"/> SUBSCRIBE NOW!
                  </motion.h2>
                  <div className="flex flex-col lg:flex-row max-w-2xl mx-auto bg-white/20 backdrop-blur-xl rounded-3xl p-2 shadow-2xl mt-10 gap-4">
                    <input 
                      type="email" 
                      placeholder="Enter your email address..." 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-1 px-8 py-5 lg:py-6 rounded-2xl text-lg bg-white/80 text-gray-900 placeholder-gray-500 font-semibold focus:outline-none focus:ring-4 focus:ring-orange-300/50 transition-all duration-300 shadow-inner" 
                    />
                    <motion.button 
                      onClick={handleSubscribe}
                      className={`px-10 py-5 lg:py-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl font-black uppercase text-lg shadow-2xl transition-all duration-300 flex items-center gap-3 relative overflow-hidden ${
                        isSubscribed ? 'bg-green-500 from-green-500 to-green-600' : ''
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {isSubscribed ? (
                        <>
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring" }}
                          >
                            ✅
                          </motion.div>
                          Subscribed!
                        </>
                      ) : (
                        'Subscribe Now →'
                      )}
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        ) : (
          /* ABOUT VIEW - ORIGINAL + ENHANCED */
          <motion.div
            key="about"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="min-h-screen pb-24"
          >
            <div className="max-w-6xl mx-auto px-6 py-20">
              {/* Hero About Section */}
              <motion.div 
                className="grid lg:grid-cols-2 gap-16 items-center mb-24"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ staggerChildren: 0.3 }}
              >
                <motion.div>
                  <motion.h1 
                    className="text-6xl lg:text-8xl font-black uppercase tracking-[-0.05em] leading-[0.85] mb-12 bg-gradient-to-r from-gray-900 to-orange-600 bg-clip-text text-transparent"
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                  >
                    Welcome to<br />My Culinary<br />Haven!
                  </motion.h1>
                  <motion.button 
                    onClick={handleGoHome}
                    className="bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white px-12 py-5 rounded-3xl font-black uppercase text-xl shadow-2xl  hover:scale-105 transition-all duration-500 overflow-hidden relative"
                    
                  >
                    Explore Recipes →
                  </motion.button>
                </motion.div>
                <motion.p 
                  className="text-gray-700 text-xl leading-relaxed lg:max-w-lg"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  Bonjour and welcome to the heart of my kitchen! I'm Isabella Russo, the culinary enthusiast behind this haven of flavors. Join me on a gastronomic journey where each dish carries a story.
                </motion.p>
              </motion.div>

              {/* Chef Story */}
              <motion.div 
                className="grid lg:grid-cols-2 gap-16 mb-24 items-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ staggerChildren: 0.2 }}
              >
                <motion.img 
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d" 
                  alt="Chef Isabella Russo"
                  className="w-full h-[600px] object-cover rounded-[4rem] shadow-2xl hover:shadow-orange-500/30 cursor-pointer border-8 border-white/50 hover:border-orange-400/50 transition-all duration-700"
            
                 
                />
                <div>
                  <motion.h2 
                    className="text-4xl lg:text-5xl font-black uppercase mb-8 italic bg-gradient-to-r from-gray-800 to-orange-500 bg-clip-text text-transparent"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                  >
                    From Italian Roots to Global Palates
                  </motion.h2>
                  <p className="text-gray-700 mb-10 text-xl leading-relaxed">Born and raised in Italy, my journey began in my family's kitchen. Surrounded by fresh herbs and laughter, I developed a passion for cooking.</p>
                  <div className="mt-12 p-8 bg-gradient-to-r from-orange-50 to-red-50 rounded-3xl border border-orange-200 shadow-xl">
                    <motion.p 
                      className="font-serif text-4xl text-gray-900 font-black mb-4"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      Isabella Russo
                    </motion.p>
                    <p className="uppercase text-lg font-bold tracking-widest text-orange-600">Founder of Cooks Delight</p>
                  </div>
                </div>
              </motion.div>

              
                      

              <motion.button 
                onClick={handleGoHome}
                className="block mx-auto bg-gradient-to-r from-black to-gray-900 text-white px-16 py-6 rounded-4xl font-black uppercase text-xl shadow-2xl hover:shadow-black/50 hover:scale-105 transition-all duration-500"
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                Back to Home →
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Enhanced Footer - ORIGINAL + ANIMATIONS */}
      <motion.footer 
        className="bg-gradient-to-t from-[#2d2d2d] to-[#1a1a1a] text-white py-12 px-8 mt-24 relative overflow-hidden"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        
       
        
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-center border-b border-gray-600 pb-12 mb-12 text-[12px] font-black uppercase tracking-[0.2em] gap-8">
            <motion.div 
              className="flex items-center gap-4"
              whileHover={{ scale: 1.05 }}
            >
             
              <motion.span 
                className="text-2xl lg:text-3xl normal-case font-black bg-gradient-to-r from-white via-gray-200 to-gray-300 bg-clip-text text-transparent"
                whileHover={{ scale: 1.1, y: -2 }}
              >
                Blogify
              </motion.span>
            </motion.div>
            
            <motion.nav 
              className="flex flex-wrap gap-8 lg:gap-12 justify-center text-lg"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ staggerChildren: 0.15 }}
            >
              <motion.button 
                onClick={handleGoHome}
                className="relative group hover:text-orange-400 transition-all duration-500 font-black"
                whileHover={{ y: -4, scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
              >
                Home
                <motion.span 
                  className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full group-hover:w-full transition-all duration-500 origin-left"
                  initial={false}
                />
              </motion.button>
              <motion.button 
                onClick={handleGoHome}
                className="relative group hover:text-orange-400 transition-all duration-500 font-black"
                whileHover={{ y: -4, scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
              >
                Recipes
                <motion.span 
                  className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full group-hover:w-full transition-all duration-500 origin-left"
                  initial={false}
                />
              </motion.button>
              <motion.button 
                onClick={handleViewAbout}
                className="relative group hover:text-orange-400 transition-all duration-500 font-black"
                whileHover={{ y: -4, scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
              >
                About Us
                <motion.span 
                  className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full group-hover:w-full transition-all duration-500 origin-left"
                  initial={false}
                />
              </motion.button>
            </motion.nav>
            
            <motion.div 
              className="flex gap-6 text-2xl"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              
             
              <motion.span 
                className="p-3 bg-white/10 rounded-2xl backdrop-blur-sm hover:bg-white/20 cursor-pointer shadow-xl hover:scale-125 hover:rotate-[-10deg] transition-all duration-500"
                whileHover={{ scale: 1.3, rotate: -10 }}
                whileTap={{ scale: 0.9 }}
              >
                
              </motion.span>
            </motion.div>
          </div>
          
          
            Copyright © 2026 Cooks Delight
          
        </div>
      </motion.footer>
    </div>
  );
}
