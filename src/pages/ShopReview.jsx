import { useLocation } from "react-router-dom";
import Card from "../components/Card";
import Navbar from "../components/Navbar";
import { FaStar} from "react-icons/fa"
import { useState } from "react";
import Button from "../components/Button";
import { supabase } from "../utils/supabaseClient";

export default function ShopReview() {
  const location = useLocation();
  const {id : ref_id, name, location: shopLocation, latitude, longitude, website} = location.state || {};

    const [rating, setRating] = useState(0);
    const [review, setReview] = useState("");
    const [submitted, setSubmitted] = useState(false);


    const submitReview = async function submitReview() {
        
        let { data: existingShop, error: fetchError } = await supabase
        .from('shops')
        .select('id')
        .eq('ref_id', ref_id)
        .single();
        
        if (!existingShop) {
            const {data: newShop, error} = await supabase.from('shops').insert({name:name, ref_id :ref_id, address: shopLocation, latitude: latitude, longitude: longitude})
            .select("id")
            .single();
            if (error) {
                throw error;
            }
            
            existingShop = newShop;
        }
        
        const { data: { user } } = await supabase.auth.getUser();
        const {data: existingUser, error: userError} = await supabase
            .from('profiles')
            .select('id')
            .eq('id', user.id)
            .single();
        if (userError) {
        console.error(userError.message);
        }

        const { error: visitInsertError } = await supabase.from("visits").insert({
            user_id: existingUser.id,
            shop_id: existingShop.id,
            rating,
            review,
            photo_url: null,
        });
        
        if (visitInsertError) throw visitInsertError;
        setSubmitted(true);
        return null;
    }

    return (
<Card>
  <Navbar />
  <div className=" min-w-xl flex flex-col p-6 text-black space-y-6">
    
    {/* The Shop */}
    <div className="bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 rounded-2xl p-6 shadow-md">
      <h1 className="text-3xl font-bold flex items-center gap-2">
        🍹 {name ? name : "This Shop"}
      </h1>
      {shopLocation && (
        <p className="text-lg text-gray-600 mt-2 flex items-center gap-2">
        📍 {shopLocation}
        </p>
      )}
      {website && (
        <a
          href={website}
          target="_blank"
          className="text-md text-blue-600 underline mt-2 inline-block"
        >
          Visit Website →
        </a>
      )}
    </div>

    {/* The star rating */}
    <div className="flex flex-col items-center space-y-3">
      <h2 className="text-xl font-semibold">Rate Your Experience</h2>
      <div className="flex items-center gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <FaStar
            key={star}
            className={`cursor-pointer transition-transform duration-200 ${
              star <= rating
                ? "text-yellow-400 scale-110 drop-shadow-md"
                : "text-gray-300 hover:text-yellow-200"
            }`}
            size={32}
            onClick={() => setRating(star)}
          />
        ))}
      </div>
      <span className="text-md text-gray-600">({rating}/5)</span>
    </div>

    {/* Review Box / Submission */}
    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
      {submitted ? (
        <div className="flex flex-col items-center justify-center text-center space-y-4 py-8 animate-fade-in">
          <FaStar className="text-yellow-400 text-5xl drop-shadow-md" />
          <h2 className="text-2xl font-bold text-green-700">
            Thank you for your review! 🎉
          </h2>
          <p className="text-lg text-gray-700 max-w-md">
            Your feedback helps other tea lovers discover great boba spots.
          </p>
          <Button label="Back to Dashboard" path="/dashboard" />
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center space-y-4 animate-fade-in">
          <textarea
            placeholder="Tell us about your drink, vibes, and overall experience"
            className="w-full min-h-[120px] rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-300 focus:outline-none p-3 text-gray-800 resize-y"
            value={review}
            onChange={(e) => setReview(e.target.value)}
          />
          <Button label="Submit Review" action={submitReview} />
        </div>
      )}
    </div>
  </div>
</Card>

    );
}