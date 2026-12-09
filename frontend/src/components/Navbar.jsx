import logo from "../assets/logo.png";

function Navbar() {
  return (
    <nav className="flex items-center justify-between gap-2 px-3 sm:px-8 py-1 border-b border-gray-200 bg-white">
      <img src={logo} alt="Logo" className="h-20 w-auto" />

      <h1 className="text-lg sm:text-2xl font-bold text-blue-600">
        ResumeCraft AI
      </h1>
    </nav>
  );
}

export default Navbar;