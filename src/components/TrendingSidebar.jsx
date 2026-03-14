import { useState, useEffect } from "react";
import blogs from "../data/blogs";
import { Link } from "react-router-dom";

export default function TrendingSidebar() {

  const trendingPosts = blogs.slice(0, 3);
  const sliderImages = blogs.slice(0, 8);

  const [currentSlide, setCurrentSlide] = useState(0);

  const featuredPost = blogs[9];
  const bannerPost = blogs[7];

  const [isPopupOpen, setIsPopupOpen] = useState(true);

  const popupPosts = blogs.slice(0, 6);
  const [popupSlide, setPopupSlide] = useState(0);

  const currentPopupPost = popupPosts[popupSlide];

  // Slider auto
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === sliderImages.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [sliderImages.length]);

  // Popup auto change
  useEffect(() => {
    const interval = setInterval(() => {
      setPopupSlide((prev) =>
        prev === popupPosts.length - 1 ? 0 : prev + 1
      );
    }, 3500);

    return () => clearInterval(interval);
  }, [popupPosts.length]);

  const closePopup = () => {
    setIsPopupOpen(false);
  };

  return (
    <>
      <div className="space-y-10 px-4 md:px-0">

        {/* TRENDING POSTS */}
        <div>
          <h2 className="text-lg md:text-xl font-semibold mb-5">
            Trending Post
          </h2>

          <div className="space-y-5">
            {trendingPosts.map((blog) => (
              <Link
                key={blog.id}
                to={`/blog/${blog.id}`}
                className="flex gap-3 group"
              >
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-16 h-16 md:w-20 md:h-20 object-cover rounded-md"
                />

                <div>
                  <p className="text-xs text-gray-500">{blog.date}</p>

                  <h3 className="text-sm font-medium group-hover:underline">
                    {blog.title}
                  </h3>

                  <p className="text-xs text-gray-400">{blog.author}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* IMAGE SLIDER */}
        <div className="relative h-56 md:h-64 rounded-xl overflow-hidden">

          {sliderImages.map((item, index) => (
            <img
              key={item.id}
              src={item.image}
              alt=""
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}

          <div className="absolute inset-0 bg-black/40"></div>

          <div className="absolute bottom-5 left-5 text-white pr-6">
            <p className="text-xs opacity-80">
              {sliderImages[currentSlide].date}
            </p>

            <h3 className="text-base md:text-lg font-semibold leading-snug">
              {sliderImages[currentSlide].title}
            </h3>

            <p className="text-xs md:text-sm opacity-80">
              {sliderImages[currentSlide].author}
            </p>
          </div>

          {/* dots */}
          <div className="absolute bottom-3 right-4 flex gap-2">
            {sliderImages.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full ${
                  index === currentSlide
                    ? "bg-white scale-125"
                    : "bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>

        {/* FEATURED CARD */}
        <div className="border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
          <Link
            to={`/blog/${featuredPost.id}`}
            className="flex flex-col md:flex-row"
          >

            <img
              src={featuredPost.image}
              alt={featuredPost.title}
              className="w-full md:w-1/2 h-44 md:h-auto object-cover"
            />

            <div className="p-4 flex flex-col justify-center">
              <p className="text-xs text-gray-500 mb-1">
                {featuredPost.date}
              </p>

              <h3 className="text-base md:text-lg font-semibold mb-2 hover:underline">
                {featuredPost.title}
              </h3>

              <p className="text-sm text-gray-600 line-clamp-3">
                {featuredPost.description}
              </p>

              <p className="text-xs text-gray-400 mt-3">
                By {featuredPost.author}
              </p>
            </div>

          </Link>
        </div>

      </div>


      {/* CENTERED BANNER (FIXED) */}
      <div className="mt-16">

        <div className="max-w-6xl mx-auto px-4">

          <div className="relative h-[320px] md:h-[420px] rounded-xl overflow-hidden">

            <img
              src={bannerPost.image}
              alt={bannerPost.title}
              className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/50"></div>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">

              <p className="text-xs md:text-sm opacity-80 mb-2">
                {bannerPost.date}
              </p>

              <h2 className="text-xl md:text-3xl font-bold mb-3 leading-snug">
                {bannerPost.title}
              </h2>

              <p className="text-xs md:text-sm opacity-90 mb-5 max-w-xl line-clamp-2">
                {bannerPost.description}
              </p>

              <Link
                to={`/blog/${bannerPost.id}`}
                className="bg-white text-black px-6 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition"
              >
                Read Article →
              </Link>

            </div>

          </div>

        </div>

      </div>


      {/* POPUP */}
      {isPopupOpen && (
        <div className="fixed bottom-4 right-4 md:bottom-8 md:right-6 z-50">

          <div className="bg-white/95 backdrop-blur-md rounded-xl w-64 md:w-80 shadow-xl border p-4 md:p-5 relative">

            <button
              onClick={closePopup}
              className="absolute top-2 right-3 text-gray-700 text-lg font-bold"
            >
              ×
            </button>

            <p className="text-xs text-gray-500 mb-1">
              {currentPopupPost.date}
            </p>

            <h3 className="text-sm font-semibold mb-2">
              {currentPopupPost.title}
            </h3>

            <p className="text-xs text-gray-600 mb-3 line-clamp-2">
              {currentPopupPost.description}
            </p>

            <p className="text-xs text-gray-400 mb-3">
              By {currentPopupPost.author}
            </p>

            <Link
              to={`/blog/${currentPopupPost.id}`}
              onClick={closePopup}
              className="block w-full text-center bg-purple-500 text-white py-2 rounded-lg text-xs font-semibold hover:bg-purple-600 transition"
            >
              Read More →
            </Link>

          </div>

        </div>
      )}

    </>
  );
}