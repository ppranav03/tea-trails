import Card from "../components/Card";
import { supabase } from "../utils/supabaseClient";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";

export default function Reviews(){

    const [visits, setVisits] = useState([]);
    
    useEffect(() => {

        async function getReviews() {
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
        console.error("No user logged in");
        return;
        }

        const { data: visits, error } = await supabase
        .from("visits")
        .select(`
            id,
            rating,
            review,
            visited_at,
            shop:shops (
            id,
            name,
            address,
            latitude,
            longitude
            ),
            user:profiles (
            id,
            first_name,
            last_name,
            email
            )
        `)
        .eq("user_id", user.id);

        if (error) {
            console.error("Error fetching visits:", error.message);
        }
        else{
            console.log(visits)
            setVisits(visits);
        }
    }

    getReviews();

    }, [])

    return (
        <Card>
            <Navbar/>
            <div className="w-full flex flex-wrap items-center justify-between">
                <div className="flex bg-white bg-opacity-50 rounded-xl shadow-lg p-8">
                    {
                        visits.length > 0 ? (
                            visits.map((visits) => (
                                <div key={visits.id} className="mb-4 p-4 border-b w-full">
                                    <h2 className="text-xl font-bold">{visits.shop.name}</h2>
                                    <p className="text-gray-600">{visits.shop.address}</p>
                                    <p className="mt-2">Rating: {visits.rating}⭐</p>
                                    <p className="mt-2">Review: {visits.review}</p>
                                    <p className="mt-2 text-sm text-gray-500">Visited on: {new Date(visits.visited_at).toLocaleDateString()}</p>
                                </div>
                            ))
                        )
                         : ( <p className="text-green-700 hover:text-gray-700"> <a href = "/dashboard"> Create your first Review!</a></p>)
                    }
                </div>

            </div>
        </Card>
    )
}