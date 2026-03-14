import Navbar from "../components/Navbar"
import BlogCard from "../components/BlogCard"
import Footer from "../components/Footer"

export default function Listing() {
  const posts = [
    { id: 1, title: "The Future of AI", image: "https://picsum.photos/400/300?1" },
    { id: 2, title: "Travel in Europe", image: "https://picsum.photos/400/300?2" },
    { id: 3, title: "Modern Web Design", image: "https://picsum.photos/400/300?3" },
    { id: 4, title: "Healthy Living Tips", image: "https://picsum.photos/400/300?4" },
    { id: 5, title: "Photography Guide", image: "https://picsum.photos/400/300?5" },
    { id: 6, title: "Electric Vehicles", image: "https://picsum.photos/400/300?6" },
    { id: 7, title: "Minimal UI Trends", image: "https://picsum.photos/400/300?7" },
    { id: 8, title: "Startup Culture", image: "https://picsum.photos/400/300?8" },
    { id: 9, title: "Work From Home", image: "https://picsum.photos/400/300?9" },
  ]

  return (
    <>
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">Blog Listing</h1>
        <p className="text-indigo-100 text-lg">
          Discover our latest stories and creative insights
        </p>
      </section>

      {/* Blog Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
          {posts.map(post => (
            <div key={post.id} className="animate-fadeIn">
              <BlogCard title={post.title} image={post.image} />
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  )
}