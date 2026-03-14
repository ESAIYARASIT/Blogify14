import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PersonalBlog from "./pages/PersonalBlog";
import SingleBlogPage from "./pages/SingleBlogPage";
import NewBlog from "./pages/NewBlog";
import CookingBlogPage from "./pages/CookingBlogPage";
import TravelBlogPage from "./pages/TravelBlogPage";
import FashionTipsPage from "./pages/FashionTipsPage";
import WriterLogin from "./pages/WriterLogin";
import WriterSignup from "./pages/WriterSignup";
import WriterDashboard from "./pages/WriterDashboard";
import AuthProvider, { AuthContext } from "./context/AuthContext";
import Explore from './pages/Explore';
/* ================= PROTECTED ROUTE ================= */
function ProtectedRoute({ children, role }) {
  const { user } = useContext(AuthContext);

  if (!user) return <Navigate to="/" />;
  if (role && user.role !== role) return <Navigate to="/" />;

  return children;
}

/* ================= APP CONTENT ================= */
function AppContent() {
  const location = useLocation();

  // Hide navbar on writer dashboard
  const hideNavbar = location.pathname.startsWith("/writer-dashboard");

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />
        <Route path="/blogs" element={<Home />} />
<Route path="/:source/:id" element={<SingleBlogPage />} />
        {/* ✅ FIXED: Single Blog Routes for ALL categories */}
        <Route path="/blog/:id" element={<SingleBlogPage />} />
        <Route path="/personal-blog/:id" element={<SingleBlogPage />} />
        <Route path="/cooking-blog/:id" element={<SingleBlogPage />} />
        <Route path="/travel-blog/:id" element={<SingleBlogPage />} />
        
        {/* Category Pages */}
        <Route path="/personal-blog" element={<PersonalBlog />} />
        <Route path="/new-blog" element={<NewBlog />} />
        <Route path="/cooking-blog" element={<CookingBlogPage />} />
        <Route path="/travel-blog" element={<TravelBlogPage />} />
        <Route path="/fashion-tips" element={<FashionTipsPage />} />
        <Route path="/explore" element={<Explore />} />
        {/* Auth */}
        <Route path="/writer-login" element={<WriterLogin />} />
        <Route path="/writer-signup" element={<WriterSignup />} />

        {/* Writer Dashboard */}
        <Route
          path="/writer-dashboard"
          element={
            <ProtectedRoute role="writer">
              <WriterDashboard />
            </ProtectedRoute>
          }
        />

        {/* 404 */}
        <Route
          path="*"
          element={
            <div className="pt-24 text-center text-2xl">
              404 - Page Not Found
            </div>
          }
        />
      </Routes>
    </>
  );
}

/* ================= MAIN APP ================= */
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AuthProvider>
  );
}
