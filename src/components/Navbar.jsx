import Button from "./Button";

export default function Navbar({children}) {
  return (
      <nav className="w-full flex items-center justify-between bg-white bg-opacity-70 backdrop-blur-md px-6 py-4 rounded-xl shadow-md">
        <h1 className="text-2xl font-bold text-green-700 drop-shadow-lg">Tea Trail</h1>
        <div className="flex space-x-6 items-center">
          <a href="/" className="text-gray-600 hover:text-green-600">Home</a>
          <a href="/reviews" className="text-gray-600 hover:text-green-600">Reviews</a>
          <a href="/about" className="text-gray-600 hover:text-green-600">About</a>
          {children}
        </div>
      </nav>
  );
}