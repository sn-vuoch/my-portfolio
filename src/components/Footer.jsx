function Footer({ className }) {
  return (
    <div
      className={`flex justify-between items-center font-outfit px-15 ${className} border-t border-gray-200 dark:border-gray-800`}
    >
      <p className="text-sm text-gray-800 dark:text-gray-100">
        &copy; 2026 Srin Naravuoch. All rights reserved.
      </p>
      <ul className="flex items-center gap-3">
        <li>
          <a href="">
            <i className="fa-brands fa-github text-2xl text-gray-800 hover:text-gray-600 dark:text-gray-100 dark:hover:text-gray-400"></i>
          </a>
        </li>
        <li>
          <a href="">
            <i className="fa-brands fa-telegram text-2xl text-gray-800 hover:text-gray-600 dark:text-gray-100 dark:hover:text-gray-400"></i>
          </a>
        </li>
        <li>
          <a href="">
            <i className="fa-brands fa-facebook text-2xl text-gray-800 hover:text-gray-600 dark:text-gray-100 dark:hover:text-gray-400"></i>
          </a>
        </li>
      </ul>
    </div>
  );
}

export default Footer;
