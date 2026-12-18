import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import LoadingScreen from "./components/LoadingScreen";
import CustomCursor from "./components/CustomCursor";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Services from "./sections/Services";
import Blog from "./sections/Blog";
import Contact from "./sections/Contact";
import Testimonials from "./sections/Testimonials";
import Footer from "./sections/Footer";

import useScrollReveal from "./hooks/useScrollReveal";

// Lazy Loaded Pages
const BlogDetails = lazy(() => import("./sections/BlogDetails"));
const NotFound = lazy(() => import("./sections/NotFound"));

function App() {
  useScrollReveal();

  return (
    <>
      <LoadingScreen />
      <CustomCursor />

      <Suspense
        fallback={
          <div
            role="status"
            style={{
              minHeight: "100vh",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#0b1020",
              color: "#f8fafc",
              fontFamily: "Inter, sans-serif",
            }}
          >
            Loading Page...
          </div>
        }
      >
        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                <Navbar />
                <Hero />
                <About />
                <Skills />
                <Experience />
                <Projects />
                <Services />
                <Blog />
                <Testimonials />
                <Contact />
                <Footer />
              </>
            }
          />

          {/* Blog Details Page */}
          <Route
            path="/blog/:id"
            element={<BlogDetails />}
          />

          {/* 404 Not Found Page */}
          <Route
            path="*"
            element={<NotFound />}
          />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;