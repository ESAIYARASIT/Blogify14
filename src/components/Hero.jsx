import { useState } from "react";
import blogs from "../data/blogs";
import BlogCard from "../components/BlogCard";
import Footer from "../components/Footer";

export default function Home() {
  const [visible, setVisible] = useState(3);

  const loadMore = () => {
    setVisible((prev) => prev + 3);
  };

  return (
    <>
      <div className="pt-24 px-6 max-w-7xl mx-auto">
        
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold">
            Exploring New Articles
          </h1>
          <p className="text-gray-500 mt-2">
            Ideas, trends, and inspiration for a brighter future
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {blogs.slice(0, visible).map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>

        {visible < blogs.length && (
          <div className="text-center mt-10">
            <button
              onClick={loadMore}
              className="border px-6 py-2 hover:bg-black hover:text-white transition"
            >
              Load More
            </button>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}