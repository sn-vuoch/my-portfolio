import Logo from "../assets/dark.svg?react";
function NavBar() {
  return (
    <div className="font-outfit px-35 py-5 flex justify-between items-center border-b border-gray-200">
      <h1 className="text-xl font-black text-gray-950">NRV.</h1>
      <ul className="flex gap-6">
        <li className="text-gray-800 hover:underline hover:decoration-gray-300 hover:underline-offset-4">
          Home
        </li>
        <li className="text-gray-800 hover:underline hover:decoration-gray-300 hover:underline-offset-4">
          About
        </li>
        <li className="text-gray-800 hover:underline hover:decoration-gray-300 hover:underline-offset-4">
          Project
        </li>
        <li className="text-gray-800 hover:underline hover:decoration-gray-300 hover:underline-offset-4">
          Resume
        </li>
        <li className="text-gray-800 hover:underline hover:decoration-gray-300 hover:underline-offset-4">
          Contact
        </li>
      </ul>
      <Logo className="w-4 cursor-pointer" />
    </div>
  );
}

export default NavBar;
