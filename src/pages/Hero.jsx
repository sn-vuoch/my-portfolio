import { Link } from "react-router-dom";

function Hero({ className, isDark }) {
  return (
    <div className={`${className} flex justify-between items-center px-35 `}>
      <div className={`flex flex-col justify-center gap-7 font-outfit  `}>
        <p className="uppercase text-blue-500 text-base font-semibold tracking-widest">
          Web | App Developer
        </p>
        <h2 className="text-6xl text-gray-950 w-100 font-bold dark:text-white">
          Hi, I'm Nara Vuoch.
        </h2>
        <h3 className="w-150 text-gray-600 text-xl">
          A full-stack developer and UX designer passionate about building fast,
          accessible, and beautiful digital products. Welcome to my portfolio.
        </h3>
        <div className="flex gap-2">
          <Link to="/resume">
            <button className="flex gap-2 text-white text-base bg-gray-950 px-5 py-2 rounded-4xl cursor-pointer hover:bg-gray-700 transition-colors duration-300 dark:bg-gray-800 ">
              <span>View Resume</span>
              <img
                className="w-5 h-5 mt-1"
                src="./src/assets/arrow-right.svg"
                alt="arrow-right"
              />
            </button>
          </Link>

          <Link to="/contact">
            <button className="text-gray-950 text-base border border-gray-600 px-5 py-2 rounded-4xl cursor-pointer hover:bg-gray-100 transition-colors duration-300 dark:text-white dark:hover:text-gray-950">
              Let's Talk
            </button>
          </Link>
        </div>
      </div>
      <img
        className="w-100 h-100 rounded-full object-cover border-2 border-blue-500"
        src="./src/assets/my-profile-white.png"
        alt="srin naravuoch profile"
      />
    </div>
  );
}

export default Hero;
