import { Link } from "react-router-dom";

export default function BlogCard({ blog }) {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition">
      <img src={blog.image} alt={blog.title} className="h-48 w-full object-cover" />

      <div className="p-4">
        <div className="text-sm text-gray-500 mb-2">
          {blog.author} • {blog.date}
        </div>

        <h2 className="text-lg font-semibold mb-2">{blog.title}</h2>

        <p className="text-gray-600 text-sm mb-4">
          {blog.description}
        </p>

        <Link
          to={`/blog/${blog.id}`}
          className="text-sm font-medium text-black border px-4 py-2 inline-block hover:bg-black hover:text-white transition"
        >
          READ MORE →
        </Link>
      </div>
    </div>
  );
}