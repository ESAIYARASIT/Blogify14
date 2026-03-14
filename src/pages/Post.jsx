import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

export default function Post() {
  return (
    <>
      <Navbar />

      <section className="max-w-3xl mx-auto px-6 py-24">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          The Impact of Technology
        </h1>

        <p className="text-gray-500 mb-10">
          By John Doe • Feb 2026
        </p>

        <img
          src="https://picsum.photos/800/500"
          alt="Post"
          className="rounded-2xl mb-12 shadow-xl"
        />

        <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
          <p>
            Technology has significantly transformed how businesses operate.
            From remote collaboration tools to AI-powered automation,
            companies are evolving faster than ever.
          </p>

          <p>
            The workplace is no longer confined to a physical office.
            Digital innovation enables teams to collaborate globally
            with seamless communication.
          </p>

          <p>
            As technology continues to evolve, adaptability and
            continuous learning will define success in the future workplace.
          </p>
        </div>
      </section>

      <Footer />
    </>
  )
}