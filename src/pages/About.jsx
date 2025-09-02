import Card from "../components/Card"
import Navbar from "../components/Navbar"
import { CupSoda, Star, MapPin, User } from "lucide-react"

export default function About() {
  return (
    <Card>
      <Navbar />
      <div className="p-8 space-y-6">
        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
          <CupSoda className="w-8 h-8 text-pink-500" />
          About This App
        </h1>

        <p className="text-gray-600 leading-relaxed">
          Welcome to <span className="font-semibold">Boba Finder</span> — your personal tool to discover, track, 
          and review bubble tea shops near you. Whether you’re trying to find new places, 
          remember your favorite spots, or share your experiences with others, this app 
          makes it simple and fun.
        </p>

        <h2 className="text-2xl font-semibold text-gray-700 flex items-center gap-2">
          <Star className="w-6 h-6 text-yellow-500" />
          Features
        </h2>
        <ul className="list-none text-gray-600 space-y-2">
          <li className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-green-600" />
            Explore nearby bubble tea shops with interactive maps.
          </li>
          <li className="flex items-center gap-2">
            <Star className="w-5 h-5 text-pink-400" />
            Leave ratings and reviews for places you visit.
          </li>
          <li className="flex items-center gap-2">
            <CupSoda className="w-5 h-5 text-purple-500" />
            Save your visit history to look back on later.
          </li>
          <li className="flex items-center gap-2">
            <User className="w-5 h-5 text-blue-500" />
            Seamless login and profile management powered by Supabase.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold text-gray-700 flex items-center gap-2">
          <CupSoda className="w-6 h-6 text-pink-400" />
          Our Goal
        </h2>
        <p className="text-gray-600 leading-relaxed">
          The goal of this app is to help boba lovers connect with local shops and 
          discover hidden gems in their area. We believe bubble tea is more than just 
          a drink — it’s an experience worth sharing!
        </p>

        <p className="text-gray-500 italic">
          Built with React, Express.js, and Supabase.
        </p>
      </div>
    </Card>
  )
}
