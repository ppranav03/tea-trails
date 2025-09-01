import React, { useEffect, useState } from "react";
import { supabase } from "../utils/supabaseClient";
import Button from "../components/Button";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";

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

    const { data: { subscription },} = supabase.auth.onAuthStateChange((_event, session) => {
        if (!session || !session.user) {
        navigate("/login");
        }
    });

    return () => subscription.unsubscribe();
}, [navigate]);


useEffect(() => {
    const ll = `${center[0]},${center[1]}`;
    fetch(`http://localhost:5000/api/places?query=bubble%20tea&ll=${ll}`)
    .then(response => response.json())
    .then(data => {
        const newPlaces = data.results.map(place => {
            return {'id': place.fsq_place_id, 'name': place.name, 'address' : place.location.formatted_address, 'latitude' : place.latitude, 'longitude' : place.longitude}
            }

        )
        setBobaPlaces(newPlaces);
    })
}, [center]);

// Getting Boba shop Markers
function MarkShops({ bobaPlaces }) {
    return (
    <div>
        {bobaPlaces.map(place => (
        <Marker key={place.id} position={[place.latitude, place.longitude]}>
            <Popup>
            <div>
                <p className="font-bold">{place.name}</p>
                <p className="text-sm">{place.address}</p>
                <Link
                to={`/shop/${place.id}/review`}
                state={{ name: place.name, location: place.address }}
                className="text-green-700 underline"
                >
                Write a Review
                </Link>
            </div>
            </Popup>
        </Marker>
        ))}
    </div>
    );
}

// Finds user center if they permit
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

function NavigateMap({ setCenter }) {
    const map = useMapEvents({
        moveend: () => {
        const newCenter = map.getCenter();
        setCenter([newCenter.lat, newCenter.lng]);
        },
        zoomend: () => {
        const newCenter = map.getCenter();
        setCenter([newCenter.lat, newCenter.lng]);
        }
    });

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
      <Navbar>
        <Button 
            label="Sign Out"
            action={handleLogout}
          />
        </Navbar>

      <div className="flex flex-row items-center justify-between w-full">
        <div className="flex bg-white bg-opacity-50 rounded-xl shadow-lg p-8">
          <div className="flex flex-row justify-between">
            <input
              type="search"
              id="search-input"
              placeholder="Find a Boba Shop"
              className="flex w-full px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-300 mr-4"
            />
            <Button label="Search" />
          </div>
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
          <UserCenter />
          <MarkShops bobaPlaces={bobaPlaces} />
          <NavigateMap setCenter={setCenter}/>
        </MapContainer>
      </div>
    </div>
  );
}
