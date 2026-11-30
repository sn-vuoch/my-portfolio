import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Hero from "./pages/Hero";
import About from "./pages/About";
import Project from "./pages/Project";
import Resume from "./pages/Resume";
import Contact from "./pages/Contact";
import { Route, Routes } from "react-router-dom";
import { useState, useEffect } from "react";

function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <div className="min-h-screen flex flex-col dark:bg-gray-950 dark:text-white transition-colors duration-300">
      <NavBar isDark={isDark} toggleTheme={toggleTheme} />
      <Routes>
        <Route
          className=" flex-1 flex flex-col"
          path="/"
          element={<Hero className="flex-10" isDark={isDark} />}
        />
        <Route
          className=" flex-1 flex flex-col"
          path="/about"
          element={<About className="flex-10" />}
        />
        <Route
          className=" flex-1 flex flex-col"
          path="/project"
          element={<Project className="flex-10" />}
        />
        <Route
          className=" flex-1 flex flex-col"
          path="/resume"
          element={<Resume className="flex-10" />}
        />
        <Route
          className=" flex-1 flex flex-col"
          path="/contact"
          element={<Contact className="flex-10" />}
        />
      </Routes>

      <Footer className="flex-1" />
    </div>
  );
}

export default App;
