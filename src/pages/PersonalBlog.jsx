import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import blogs from "../data/blogs";
import cookingData from "../data/cookingData";
import personalData from "../data/personalData";
import travelData from "../data/travelData"; 

export default function PersonalBlog() {
  /* ================= HERO AUTO SLIDER ================= */
  const heroSlides = blogs.slice(0, 8);
  const [currentHero, setCurrentHero] = useState(3);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero((prev) =>
        prev === heroSlides.length - 1 ? 0 : prev + 1
      );
    }, 4000);
    return () => clearInterval(interval);
  }, [heroSlides.length]);

  /* ================= PERSONAL BLOG ================= */
  const personalPosts = personalData;

  /* ================= COOKING BLOG ================= */
  const cookingPosts = cookingData;
  const postsPerPage = 6;
  const [page, setPage] = useState(1);
  const cookingRef = useRef(null);
  // ✅ REMOVED firstRender ref and useEffect - NO AUTO SCROLL

  const totalPages = Math.ceil(cookingPosts.length / postsPerPage);
  const indexOfLastPost = page * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const selectedCooking = cookingPosts.slice(
    indexOfFirstPost,
    indexOfLastPost
  );

  // ✅ NO AUTO SCROLL - just change page
  const nextPage = () => {
    if (page < totalPages) {
      setPage(page + 1);
    }
  };

  const prevPage = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  };

  /* ================= TRAVEL BLOG ================= */
  const travelPostsPerPage = 6;
  const [travelPage, setTravelPage] = useState(1);
  const travelRef = useRef(null);
  // ✅ REMOVED firstTravelRender ref and useEffect - NO AUTO SCROLL

  const travelTotalPages = Math.ceil(travelData.length / travelPostsPerPage);
  const travelIndexOfLastPost = travelPage * travelPostsPerPage;
  const travelIndexOfFirstPost = travelIndexOfLastPost - travelPostsPerPage;
  const currentTravelPosts = travelData.slice(travelIndexOfFirstPost, travelIndexOfLastPost);

  // ✅ SIMPLIFIED - NO AUTO SCROLL
  const travelNextPage = () => {
    if (travelPage < travelTotalPages) {
      setTravelPage(travelPage + 1);
    }
  };

  const travelPrevPage = () => {
    if (travelPage > 1) {
      setTravelPage(travelPage - 1);
    }
  };

  return (
    <>
      <div className="pt-28 px-6 max-w-7xl mx-auto">
        
        {/* ================= HERO SECTION ================= */}
        <div className="relative h-[450px] rounded-xl overflow-hidden mb-24">
          {heroSlides.map((slide, index) => (
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.title}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                index === currentHero ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute bottom-12 left-12 text-white max-w-2xl">
            <h1 className="text-4xl font-bold mb-4">
              {heroSlides[currentHero].title}
            </h1>
            <p className="text-sm opacity-90 mb-3">
              {heroSlides[currentHero].description}
            </p>
            <p className="text-xs opacity-80">
              {heroSlides[currentHero].date} • {heroSlides[currentHero].author}
            </p>
            <Link
              to={`/blog/${heroSlides[currentHero].id}`}
              className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Read More
            </Link>
          </div>
        </div>

        {/* ================= FASHION BLOG SECTION ================= */}
        <div className="mb-24">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-2xl font-semibold italic">Fashion Blog</h2>
            <Link
              to="/new-blog"
              className="text-blue-600 hover:underline font-medium"
            >
              View More →
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* LEFT BIG CARD */}
            <div className="lg:col-span-6 h-[450px] overflow-hidden rounded-lg relative group">
              <Link to={`/blog/${personalPosts[0].id}`}>
                <img
                  src={personalPosts[0].image}
                  alt={personalPosts[0].title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute bottom-4 left-4 bg-black/40 text-white p-4 rounded">
                  <h3 className="text-2xl font-semibold group-hover:underline">
                    {personalPosts[0].title}
                  </h3>
                  <p className="text-sm mt-1">{personalPosts[0].description}</p>
                </div>
              </Link>
            </div>

            {/* RIGHT STACK */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              {personalPosts.slice(1).map((post) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.id}`}
                  className="flex flex-col md:flex-row items-center md:items-start gap-4 group"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full md:w-32 h-32 object-cover rounded-md flex-shrink-0 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="flex-1">
                    <div className="w-10 h-1 bg-pink-500 mb-1"></div>
                    <h4 className="text-lg font-medium group-hover:underline">{post.title}</h4>
                    <p className="text-xs text-gray-500 mt-1">
                      {post.description.slice(0, 60)}...
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <img
                        src={post.authorImage}
                        alt={post.author}
                        className="w-6 h-6 rounded-full object-cover"
                      />
                      <span className="text-xs text-gray-700">{post.author}</span>
                      <span className="text-xs text-gray-500 ml-auto">{post.date}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="flex justify-center mt-10">
            <Link
              to="/new-blog"
              className="px-6 py-3 bg-black text-white rounded-md hover:bg-gray-800 transition"
            >
              View More Fashion Blogs →
            </Link>
          </div>
        </div>

        {/* ================= COOKING BLOG SECTION ================= */}
        <div className="mb-24" ref={cookingRef}>
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-2xl font-semibold">Cooking blog</h2>
            <Link
              to="/cooking-blog"
              className="text-blue-600 hover:underline font-medium"
            >
              View More →
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {selectedCooking.map((post) => (
              <div key={post.id} className="group flex flex-col">
                <Link to={`/blog/${post.id}`}>
                  <div className="overflow-hidden rounded-lg">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="text-base font-semibold mt-5 group-hover:underline">
                    {post.title}
                  </h3>
                </Link>

                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2">
                    <img
                      src={post.authorImage}
                      alt={post.author}
                      className="w-6 h-6 rounded-full object-cover"
                    />
                    <span className="text-xs text-gray-700">{post.author}</span>
                  </div>
                  <span className="text-xs text-gray-500">{post.date}</span>
                </div>
              </div>
            ))}
          </div>

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-3 mt-14 flex-wrap">
              <button
                onClick={prevPage}
                disabled={page === 1}
                className={`px-4 py-2 border rounded-md transition ${
                  page === 1 ? "opacity-40 cursor-not-allowed" : "hover:bg-black hover:text-white"
                }`}
              >
                Prev
              </button>

              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`w-10 h-10 rounded-full transition font-medium ${
                    page === i + 1 ? "bg-black text-white" : "bg-gray-200 hover:bg-gray-300"
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                onClick={nextPage}
                disabled={page === totalPages}
                className={`px-4 py-2 border rounded-md transition ${
                  page === totalPages ? "opacity-40 cursor-not-allowed" : "hover:bg-black hover:text-white"
                }`}
              >
                Next
              </button>
            </div>
          )}
        </div>

        <div className="flex justify-center mt-10">
          <Link
            to="/cooking-blog"
            className="px-6 py-3 bg-black text-white rounded-md hover:bg-gray-800 transition"
          >
            View More Cooking blogs →
          </Link>
        </div>

        {/* ================= TRAVEL BLOG SECTION ================= */}
        <div className="mb-24" ref={travelRef}>
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-2xl font-semibold">Travel Blog</h2>
            <Link
              to="/travel-blog"
              className="text-blue-600 hover:underline font-medium"
            >
              View More →
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {currentTravelPosts.map((post) => (
              <div key={post.id} className="group flex flex-col">
                <Link to={`/blog/${post.id}`}>
                  <div className="overflow-hidden rounded-lg">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="text-base font-semibold mt-5 group-hover:underline">
                    {post.title}
                  </h3>
                </Link>

                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2">
                    <img
                      src={post.authorImage}
                      alt={post.author}
                      className="w-6 h-6 rounded-full object-cover"
                    />
                    <span className="text-xs text-gray-700">{post.author}</span>
                  </div>
                  <span className="text-xs text-gray-500">{post.date}</span>
                </div>
              </div>
            ))}
          </div>

          {/* PAGINATION */}
          {travelTotalPages > 1 && (
            <div className="flex justify-center items-center gap-3 mt-14 flex-wrap">
              <button
                onClick={travelPrevPage}
                disabled={travelPage === 1}
                className={`px-4 py-2 border rounded-md transition ${
                  travelPage === 1
                    ? "opacity-40 cursor-not-allowed"
                    : "hover:bg-black hover:text-white"
                }`}
              >
                Prev
              </button>

              {Array.from({ length: travelTotalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setTravelPage(i + 1)}
                  className={`w-10 h-10 rounded-full transition font-medium ${
                    travelPage === i + 1
                      ? "bg-black text-white"
                      : "bg-gray-200 hover:bg-gray-300"
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                onClick={travelNextPage}
                disabled={travelPage === travelTotalPages}
                className={`px-4 py-2 border rounded-md transition ${
                  travelPage === travelTotalPages
                    ? "opacity-40 cursor-not-allowed"
                    : "hover:bg-black hover:text-white"
                }`}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
