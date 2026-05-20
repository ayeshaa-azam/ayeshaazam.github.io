import { Routes, Route, Link, useLocation } from "react-router-dom"

import Home from "./pages/Home"
import CV from "./pages/CV"
import Research from "./pages/Research"
import Teaching from "./pages/Teaching"
import Blog from "./pages/Blog"

export default function App() {
  const location = useLocation()

  const nav = [
    { name: "Home", path: "/" },
    { name: "CV", path: "/cv" },
    { name: "Research", path: "/research" },
    { name: "Teaching", path: "/teaching" },
    { name: "Blog", path: "/blog" },
  ]

  return (
    <div className="min-h-screen bg-white">

      {/* TOP HEADER (lab style) */}
      <header className="border-b">
        <div className="max-w-6xl mx-auto px-6 py-6">

          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">

            {/* Identity block (MIT-style) */}
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">
                Ayesha Azam
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                PhD Researcher · Artificial Intelligence · Augmented Reality · Healthcare Education
              </p>
            </div>

            {/* NAV LINKS (simple academic links) */}
            <nav className="flex gap-5 text-sm">
              {nav.map((item) => {
                const active = location.pathname === item.path

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={
                      active
                        ? "text-black font-medium"
                        : "text-gray-500 hover:text-black"
                    }
                  >
                    {item.name}
                  </Link>
                )
              })}
            </nav>

          </div>
        </div>
      </header>

      {/* CONTENT */}
      <main className="max-w-6xl mx-auto px-6 py-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cv" element={<CV />} />
          <Route path="/research" element={<Research />} />
          <Route path="/teaching" element={<Teaching />} />
          <Route path="/blog" element={<Blog />} />
        </Routes>
      </main>

      {/* FOOTER */}
      <footer className="border-t mt-16">
        <div className="max-w-6xl mx-auto px-6 py-6 text-sm text-gray-500">
          © {new Date().getFullYear()} Ayesha Azam · PhD Research Portfolio
        </div>
      </footer>

    </div>
  )
}