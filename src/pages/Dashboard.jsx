import React, { useEffect, useState } from "react";
import { supabase } from "../utils/supabaseClient";
import Button from "../components/Button";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";
import { useNavigate } from "react-router-dom";

let DefaultIcon = L.icon({
  iconUrl,
  shadowUrl: iconShadow,
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function Dashboard() {
  const [searchStop, setSearchStop] = useState("");
  const [center, setCenter] = useState([40.7128,-74.0060]);
  const [bobaPlaces, setBobaPlaces] = useState([]);
  const hasLocated = React.useRef(false);
  const navigate = useNavigate()

    useEffect(() => {
    const checkSession = async () => {
        const { data } = await supabase.auth.getSession();
        if (!data.session || !data.session.user) {
        navigate("/login");
        }
    };

    checkSession();

    const {
        data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
        if (!session || !session.user) {
        navigate("/login");
        }
    });

    return () => subscription.unsubscribe();
    }, [navigate]);

    useEffect(() => {
        if (!hasLocated.current) return;
        const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            'X-Places-Api-Version': '2025-06-17',
            authorization: 'Bearer OHPMC2A3QZM313DLUYGQXPIWS4EPGT0Q3QWBNTX0Y2WDUYIM'
        }
        };

        const ll = `${center[0]},${center[1]}`;
        fetch(`http://localhost:5000/api/places?query=bubble%20tea&ll=${ll}`)
        .then(response => response.json())
        .then(data => {
            const newPlaces = data.results.map(place => {
                return {'name': place.name, 'address' : place.location.formatted_address, 'latitude' : place.latitude, 'longitude' : place.longitude}
                }

            )
            setBobaPlaces(newPlaces);
            console.log(newPlaces)
        })
    }, [center]);

    function MarkShops() {
        const map = useMap();
        useEffect(() => {
            if (bobaPlaces.length > 0) {
                bobaPlaces.forEach(place => {
                    var marker = L.marker([place.latitude, place.longitude]).addTo(map);
                    marker.bindPopup(`
                        <p>${place.name}</p>
                        <br>
                        <p>${place.address}<p>
                    `);
                });
            }
        }, [bobaPlaces, map]);

        return null;
    }

    function UserCenter() {
    const map = useMapEvents({
        locationfound(located) {
        if (!hasLocated.current) {
            setCenter([located.latlng.lat, located.latlng.lng]);
            map.setView(located.latlng, 13);
            hasLocated.current = true;
        }
        },
    });

    useEffect(() => {
        if (!hasLocated.current) {
        map.locate();
        }
    }, []);

    return null;
    }

    const handleLogout = async() => {
        const {error} = await supabase.auth.signOut();
        if (error){
            alert(`Sign out failed: ${error.message}`);
        }
    }


  return (
    <div className="min-h-screen flex flex-col items-start justify-start bg-gradient-to-br from-green-200 via-yellow-100 to-pink-200 space-y-6 p-6 font-mono">
        <div className="flex flex-row items-center justify-between w-full">
            <div className="flex flex-col justify-start bg-white bg-opacity-50 rounded-xl shadow-lg p-8">
                <div className="flex flex-row space-x-4">
                    <input
                        type="search"
                        id="search-input"
                        placeholder="Find a Boba Shop"
                        className="flex w-full px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-300 mr-4"
                        />
                    <Button label="Search"/>
                </div>
            </div>

            <div className="flex justify-self-end-safe">
                <Button 
                    label = "Sign Out"
                    action = {handleLogout}
                />
            </div>
        </div>
      <div
        style={{
          width: "100%",
          height: "500px",
          borderRadius: "1rem",
          overflow: "hidden",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        }}
      >
        <MapContainer
          center={center}
          zoom={13}
          style={{ height: "100%", width: "100%" }}
        >
        <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />        
        <UserCenter/>
        <MarkShops/>
        </MapContainer>
      </div>
    </div>
  );
}
