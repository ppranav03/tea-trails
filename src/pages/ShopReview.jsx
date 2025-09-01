import { useLocation } from "react-router-dom";
import Card from "../components/Card";
import Navbar from "../components/Navbar";

export default function ShopReview() {
  const location = useLocation();
  const { name, location: shopLocation } = location.state || {};

  return (
    <Card>
      <Navbar />
      <div className="p-6 text-black">
        <h1 className="text-2xl font-bold">
          Welcome to {name ? name : "this shop"}!
        </h1>
        {shopLocation && (
          <p className="text-lg mt-2">Location: {shopLocation}</p>
        )}
      </div>
    </Card>
  );
}