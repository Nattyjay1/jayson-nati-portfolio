import {
  Route,
  Routes,
  useLocation,
} from "react-router";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollToHash from "./components/layout/ScrollToHash";

import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import NotFound from "./pages/NotFound";

export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen">
      <ScrollToHash />

      <Navbar />

      <main>
        <div
          key={location.pathname}
          className="page-transition"
        >
          <Routes location={location}>
            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/projects"
              element={<Projects />}
            />

            <Route
              path="/projects/:slug"
              element={<ProjectDetails />}
            />

            <Route
              path="*"
              element={<NotFound />}
            />
          </Routes>
        </div>
      </main>

      <Footer />
    </div>
  );
}