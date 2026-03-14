import Navbar from "../components/Navbar"
import BlogCard from "../components/BlogCard"
import Footer from "../components/Footer"

export default function Author() {
  return (
    <>
      <Navbar />

      {/* Author Header */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-6">
          <img
            src="https://i.pravatar.cc/150"
            alt="Author"
            className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-white shadow-xl hover:scale-105 transition duration-500"
          />
          <h2 className="text-3xl font-bold mb-2">John Doe</h2>
          <p className="text-indigo-100 text-lg">
            UI/UX Designer & Blogger passionate about technology and design.
          </p>
        </div>
      </section>

      {/* Author Posts */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h3 className="text-2xl font-semibold mb-10 text-center">
          Articles by John
        </h3>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
          <BlogCard
            title="Design Systems"
            image="https://picsum.photos/400/300?4"
          />
        </div>
      </section>

      <Footer />
    </>
  )
}