
import React from "react";
import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import SiteLayout from "./components/SiteLayout";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Work from "./pages/Work";
import Pricing from "./pages/Pricing";
import Blog from "./pages/Blog";
import Industries from "./pages/Industries";
import Legal from "./pages/Legal";
import DetailPage from "./pages/DetailPage";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

function NotFound() {
  return (
    <div className="container py-5 text-center">
      <h1 className="display-4 fw-bold">404</h1>

      <h2>Page Not Found</h2>

      <p className="text-muted">
        Sorry, the page you are looking for does not exist.
      </p>

      <a href="/" className="btn btn-primary mt-3">
        Return to Home
      </a>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>

        {/* Public Website Routes */}
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/services" element={<Services />} />

          <Route path="/work" element={<Work />} />

          <Route path="/pricing" element={<Pricing />} />

          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/privacy-policy" element={<Legal type="privacy" />} />
          <Route path="/terms" element={<Legal type="terms" />} />
          <Route path="/cookies" element={<Legal type="cookies" />} />
          <Route path="/services/:slug" element={<DetailPage type="services" />} />
          <Route path="/work/:slug" element={<DetailPage type="portfolio" />} />
          <Route path="/blog/:slug" element={<DetailPage type="blog" />} />
        </Route>

        {/* Admin Authentication */}
        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        {/* Protected Admin Dashboard */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Unknown Routes */}
        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>
    </AuthProvider>
  );
}
