import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function WriterSignup() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};

    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Minimum 6 characters required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);

    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.find((u) => u.email === form.email && u.role === "writer")) {
      setErrors({ email: "Account already exists" });
      setLoading(false);
      return;
    }

    localStorage.setItem(
      "users",
      JSON.stringify([
        ...users,
        { role: "writer", email: form.email, password: form.password },
      ])
    );

    setLoading(false);
    navigate("/writer-login");
  };

  return (
    <div className="relative min-h-screen">
      {/* BACKGROUND IMAGE */}
      <img
        src="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
        alt="Travel"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* TEXT OVER IMAGE */}
      <div className="relative z-10 flex flex-col justify-center min-h-screen px-8 lg:px-20 text-white max-w-2xl">
        <h1 className="text-4xl sm:text-6xl font-bold mb-6">
          Travel with us
        </h1>
        <p className="text-lg sm:text-xl mb-8">
          Discover stories, share experiences and start your writing journey today.
        </p>

        <button
          onClick={() => setShowPopup(true)}
          className="bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition w-fit"
        >
          Get Started
        </button>
      </div>

      {/* POPUP TOP RIGHT - TRANSPARENT */}
      {showPopup && (
        <div className="absolute top-6 right-6 z-20 w-[90%] sm:w-[380px]">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6">

            {/* CLOSE BUTTON */}
            <div className="flex justify-end">
              <button
                onClick={() => setShowPopup(false)}
                className="text-white/80 hover:text-white text-lg backdrop-blur-sm hover:bg-white/20 rounded-full w-8 h-8 flex items-center justify-center transition-all duration-200"
              >
                ✕
              </button>
            </div>

            <h2 className="text-xl font-bold text-white mb-4">
              Sign up for free
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                name="email"
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                className="w-full p-3 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 focus:ring-2 focus:ring-white/50 outline-none text-white placeholder-white/70 transition-all duration-200"
                required
              />
              {errors.email && (
                <p className="text-red-300/90 text-sm">{errors.email}</p>
              )}

              <input
                name="password"
                type="password"
                placeholder="Create password"
                value={form.password}
                onChange={handleChange}
                className="w-full p-3 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 focus:ring-2 focus:ring-white/50 outline-none text-white placeholder-white/70 transition-all duration-200"
                required
              />
              {errors.password && (
                <p className="text-red-300/90 text-sm">{errors.password}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-full bg-white/90 backdrop-blur-sm text-black font-semibold hover:bg-white hover:shadow-xl transition-all duration-200 disabled:opacity-50"
              >
                {loading ? "Creating..." : "Continue"}
              </button>

              <div className="flex items-center my-2">
                <div className="flex-grow border-t border-white/20"></div>
                <span className="px-3 text-white/70 text-sm">Or</span>
                <div className="flex-grow border-t border-white/20"></div>
              </div>

              <button
                type="button"
                className="w-full py-3 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm hover:bg-white/20 hover:border-white/50 text-white font-semibold transition-all duration-200"
              >
                Continue with Google
              </button>

              <p className="text-center text-sm mt-4 text-white/80">
                Already have an account?{" "}
                <Link to="/writer-login" className="font-semibold underline hover:text-white">
                  Log in
                </Link>
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
