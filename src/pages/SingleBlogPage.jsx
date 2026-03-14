import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import blogs from "../data/blogs";
import cookingData from "../data/cookingData";
import personalData from "../data/personalData";
import travelData from "../data/travelData";
import Footer from "../components/Footer";
import { FiClock, FiUser, FiShare2, FiHeart } from "react-icons/fi";

export default function SingleBlogPage() {
  const { source, id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [isLiked, setIsLiked] = useState(false);

  // ✅ 1️⃣ ADDED RATING POPUP STATES
  const [showRatingPopup, setShowRatingPopup] = useState(false);
  const [rating, setRating] = useState(0);

  const allData = [
    ...blogs.map(post => ({ ...post, source: "blogs" })),
    ...cookingData.map(post => ({ ...post, source: "cooking" })),
    ...personalData.map(post => ({ ...post, source: "personal" })),
    ...travelData.map(post => ({ ...post, source: "travel" }))
  ];

  const blog = allData.find(
    (b) => b.id.toString() === id && (!source || b.source === source)
  );

  useEffect(() => {
    if (!blog) {
      navigate("/blogs");
    }
  }, [blog, navigate]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const position = params.get("position");

    if (blog) {
      const timer = setTimeout(() => {
        if (position === "below") {
          const bottomSection = document.querySelector("#article-section");
          if (bottomSection) {
            bottomSection.scrollIntoView({
              behavior: "smooth"
            });
          }
        } else {
          const topSection = document.querySelector("#top-section");
          if (topSection) {
            topSection.scrollIntoView({
              behavior: "smooth"
            });
          }
        }
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [blog, location]);

  // ✅ 2️⃣ END-OF-ARTICLE RATING POPUP DETECTION
  useEffect(() => {
    const handleScroll = () => {
      const article = document.querySelector("#article-section");
      if (!article) return;

      const rect = article.getBoundingClientRect();

      if (rect.bottom < window.innerHeight + 200) {
        setShowRatingPopup(true);
        window.removeEventListener("scroll", handleScroll);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!blog) return null;

  const wordsPerMinute = 200;
  const content = blog.content || blog.description || "";
  const wordCount = content.split(" ").length;
  const readingTime = Math.ceil(wordCount / wordsPerMinute);

  const allBlogsForScroll = [
    ...blogs,
    ...cookingData,
    ...personalData,
    ...travelData
  ];

  const scrollBlogs = [...allBlogsForScroll, ...allBlogsForScroll];

  const getBreadcrumbPath = () => {
    switch (blog.source) {
      case "cooking":
        return "/cooking-blog";
      case "personal":
        return "/personal-blog";
      case "travel":
        return "/travel-blog";
      default:
        return "/blogs";
    }
  };

  // ✅ Rating submission handler
  const handleRatingSubmit = () => {
    if (rating > 0) {
      console.log(`User rated this article: ${rating}/5 stars`);
      // Here you can save to localStorage, send to API, etc.
      alert(`Thanks for rating ${rating} ⭐${"⭐".repeat(rating - 1)}!`);
    }
    setShowRatingPopup(false);
    setRating(0);
  };

  return (
    <>
      {/* Discover More Section - UNCHANGED */}
      <div
        id="top-section"
        className="pt-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-indigo-50 via-white to-purple-50 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-pink-400 via-rose-400 to-pink-500 bg-clip-text text-transparent mb-4">
              Keep Scrolling
            </h2>
            <p className="text-xl text-gray-600">
              Discover more amazing stories ↓
            </p>
          </div>

          <div className="relative">
            <div className="flex animate-infinite-scroll-faster gap-6">
              {scrollBlogs.map((post, index) => (
                <Link
                  key={`${post.id}-${index}`}
                  to={`/${post.source === "blogs" ? "blogs" : post.source + "-blog"}/${post.id}?position=below`}
                  className="group flex-shrink-0 w-80 h-80 bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border hover:border-indigo-200"
                >
                  <div className="relative w-full h-full">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/60 to-black/20 flex flex-col items-center justify-center p-8 text-white text-center">
                      <div className="max-w-[90%] space-y-3">
                        <h3 className="font-black text-xl md:text-2xl leading-tight line-clamp-2 drop-shadow-2xl">
                          {post.title}
                        </h3>
                        <div className="flex items-center justify-center gap-2 text-sm opacity-90">
                          <span className="font-medium">{post.author}</span>
                          <span>•</span>
                          <span>{post.date}</span>
                        </div>
                        <div className="flex items-center justify-center text-xs bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full font-medium">
                          Explore Story
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Article - UNCHANGED */}
      <div
        id="article-section"
        className="px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white"
      >
        <div className="max-w-4xl mx-auto">
          <nav className="flex items-center text-sm text-gray-500 mb-8">
            <Link
              to={getBreadcrumbPath()}
              className="hover:text-indigo-600"
            >
              {blog.source.charAt(0).toUpperCase() + blog.source.slice(1)}
            </Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-gray-900">
              {blog.category}
            </span>
          </nav>

          <div className="relative mb-12 rounded-3xl overflow-hidden shadow-2xl">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute bottom-6 left-6 text-white flex gap-4">
              <div className="flex items-center gap-2 bg-black/40 px-3 py-2 rounded-full text-sm">
                <FiClock />
                {readingTime} min read
              </div>
              <div className="flex items-center gap-2 bg-black/40 px-3 py-2 rounded-full text-sm">
                <FiUser />
                {blog.author}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 mb-10 shadow-lg flex items-center gap-4">
            <img
              src={blog.authorImage || blog.image}
              className="w-14 h-14 rounded-xl object-cover"
            />
            <div>
              <h3 className="font-bold text-lg">{blog.author}</h3>
              <p className="text-sm text-gray-500">
                {blog.date} • {readingTime} min read
              </p>
            </div>
            <div className="ml-auto flex gap-3">
              <button
                onClick={() => setIsLiked(!isLiked)}
                className={`p-2 rounded-xl ${
                  isLiked ? "bg-red-500 text-white" : "hover:bg-gray-100"
                }`}
              >
                <FiHeart />
              </button>
              <button className="p-2 rounded-xl hover:bg-gray-100">
                <FiShare2 />
              </button>
            </div>
          </div>

          <h1 className="text-4xl font-black text-center mb-10">
            {blog.title}
          </h1>

          <article className="bg-white rounded-3xl p-10 shadow-xl mb-32">
            {content.split("\n").map((paragraph, index) => (
              <p key={index} className="mb-6 text-lg leading-relaxed">
                {paragraph}
              </p>
            ))}
          </article>
        </div>
      </div>

      {/* Next Articles - UNCHANGED */}
      <div className="bg-black text-white">
        {allData
          .filter((post) => post.id !== blog.id)
          .slice(0, 5)
          .map((post) => (
            <Link
              key={post.id}
              to={`/${post.source === "blogs" ? "blogs" : post.source + "-blog"}/${post.id}`}
              className="block h-screen sticky top-0"
            >
              <div className="relative h-screen w-full">
                <img
                  src={post.image}
                  alt={post.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60"></div>
                <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
                  <span className="uppercase text-sm tracking-widest mb-4 text-indigo-300">
                    Next Article
                  </span>
                  <h2 className="text-5xl font-bold max-w-4xl mb-6">
                    {post.title}
                  </h2>
                  <p className="opacity-80 mb-6">
                    {post.author} • {post.date}
                  </p>
                  <span className="border px-6 py-3 rounded-full hover:bg-white hover:text-black transition">
                    Read Article →
                  </span>
                </div>
              </div>
            </Link>
          ))}
      </div>

      {/* ✅ 3️⃣ RATING POPUP UI - BEFORE FOOTER */}
      {showRatingPopup && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white/95 backdrop-blur-2xl rounded-3xl p-8 max-w-md w-[90%] shadow-2xl text-center border border-white/50 animate-in zoom-in-95 duration-200">
            
            {/* Close button */}
            <button
              onClick={() => setShowRatingPopup(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-xl font-bold hover:scale-110 transition-all duration-200"
            >
              ×
            </button>

            <div className="pt-4">
              <div className="w-20 h-20 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl border border-yellow-200/50">
                <span className="text-3xl">⭐</span>
              </div>

              <h2 className="text-2xl font-black mb-2 text-gray-900 leading-tight">
                Would you like to rate this article?
              </h2>

              <p className="text-gray-600 mb-8 text-sm leading-relaxed max-w-sm mx-auto">
                Your feedback helps us improve our content ✨
              </p>

              {/* Interactive Stars */}
              <div className="flex justify-center gap-1 mb-8 text-3xl">
                {[1,2,3,4,5].map((star) => (
                  <span
                    key={star}
                    onClick={() => setRating(star)}
                    className={`cursor-pointer transition-all duration-200 hover:scale-110 hover:rotate-12 ${
                      rating >= star 
                        ? "text-yellow-400 drop-shadow-lg" 
                        : "text-gray-300 hover:text-yellow-400"
                    }`}
                    title={`Rate ${star} star${star > 1 ? 's' : ''}`}
                  >
                    ★
                  </span>
                ))}
              </div>

              <div className="flex justify-center gap-4 pt-2">
                <button
                  onClick={() => setShowRatingPopup(false)}
                  className="px-6 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium transition-all duration-200 hover:scale-105"
                >
                  Maybe Later
                </button>

                <button
                  onClick={handleRatingSubmit}
                  disabled={rating === 0}
                  className={`px-6 py-3 rounded-xl font-bold text-sm shadow-lg transition-all duration-300 hover:scale-105 ${
                    rating > 0
                      ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 shadow-purple-500/25 hover:shadow-xl"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  Submit Rating ({rating}/5)
                </button>
              </div>

              {rating > 0 && (
                <p className="mt-4 text-xs text-emerald-600 font-medium animate-pulse">
                  Perfect! Your rating has been recorded ✨
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      <Footer />

      <style jsx>{`
        @keyframes infinite-scroll-faster {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-infinite-scroll-faster {
          animation: infinite-scroll-faster 20s linear infinite;
        }
      `}</style>
    </>
  );
}
