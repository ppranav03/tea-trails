import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full bg-gradient-to-r from-green-300 via-yellow-200 to-pink-200 shadow-lg py-4 px-8 flex items-center justify-between rounded-b-xl mb-8">
      <div className="text-2xl font-bold text-green-700 tracking-wide drop-shadow">Tea Trail</div>
      <div className="flex space-x-6">
        <Link
          to="/"
          className="text-green-700 font-semibold hover:text-pink-500 transition"
        >
          Home
        </Link>
        <Link
          to="/signup"
          className="text-green-700 font-semibold hover:text-pink-500 transition"
        >
          Sign Up
        </Link>
      </div>
    </nav>
  );
}