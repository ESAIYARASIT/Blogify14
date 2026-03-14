import { useParams } from "react-router-dom";
import blogs from "../data/blogs";

export default function BlogDetails() {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === parseInt(id));

  if (!blog) return <div className="pt-24 text-center">Blog Not Found</div>;

  return (
    <div className="pt-24 px-6 max-w-3xl mx-auto">
      
      <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>

      <div className="text-sm text-gray-500 mb-6">
        {blog.author} • {blog.date}
      </div>

      <img
        src={blog.image}
        alt={blog.title}
        className="w-full h-96 object-cover rounded-lg mb-6"
      />

      <p className="text-gray-700 leading-7">
        {blog.content}
      </p>
    </div>
  );
}