import { NavLink } from "react-router-dom";
import { Link } from "react-router-dom";

function NavBar({ isDark, toggleTheme }) {
  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Project", path: "/project" },
    { name: "Resume", path: "/resume" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="font-outfit px-35 py-5 flex justify-between items-center border-b border-gray-200 dark:border-gray-800">
      <Link to="/">
        <h1 className="text-xl font-black text-gray-950 hover:text-gray-600 transition-colors duration-300 dark:text-white">
          NRV.
        </h1>
      </Link>

      <ul className="flex gap-6">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              isActive
                ? "text-gray-950 dark:text-white"
                : "text-gray-600 hover:text-gray-950 transition-colors duration-300 dark:text-gray-600 dark:hover:text-white"
            }
          >
            {link.name}
          </NavLink>
        ))}
      </ul>
      <i
        onClick={toggleTheme}
        className={`fa-solid ${
          isDark ? "fa-lightbulb" : "fa-lightbulb"
        } text-xl cursor-pointer transition-colors duration-300
        text-gray-950 dark:text-yellow-400`}
      ></i>
    </div>
  );
}

export default NavBar;
