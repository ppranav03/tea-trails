import { useEffect, useState } from "react";
import Button from "./Button";
import { supabase } from "../utils/supabaseClient";

const handleLogout = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) {
    alert(`Sign out failed: ${error.message}`);
  }
};

export default function Navbar({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      setIsLoggedIn(!!(data.session && data.session.user));
    };
    checkSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!(session && session.user));
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <nav className="w-full flex items-center justify-between bg-white bg-opacity-70 backdrop-blur-md px-6 py-4 rounded-xl shadow-md">
      <h1 className="text-2xl font-bold text-green-700 drop-shadow-lg">
        <a href="/">Tea Trail</a>
      </h1>
      <div className="flex space-x-6 items-center">
        <a href="/" className="text-gray-600 hover:text-green-600">Home</a>
        <a href='/dashboard' className="text-gray-600 hover:text-green-600">Map</a>
        <a href="/reviews" className="text-gray-600 hover:text-green-600">Reviews</a>
        <a href="/about" className="text-gray-600 hover:text-green-600">About</a>
        {isLoggedIn && (
          <Button
            label="Sign Out"
            action={handleLogout}
          />
        )}
        {children}
      </div>
    </nav>
  );
}