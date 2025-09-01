import Button from '../components/Button';
import Card from '../components/Card';
import Navbar from '../components/Navbar';

function Home() {
  return (
    <Card>
      <Navbar />
      <div className="flex flex-col items-center space-y-6 bg-white bg-opacity-80 rounded-2xl shadow-2xl p-10 max-w-lg w-full">
        <img
          src="https://carmyy.com/wp-content/uploads/2022/01/matcha-bubble-tea-new.jpg"
          alt="Boba Matcha"
          className="w-48 h-48 rounded-full shadow-lg mb-4 border-8 border-green-200 object-cover"
        />
        <h1 className="text-3xl font-extrabold text-green-700 mb-2 drop-shadow-lg text-center">
          Welcome to Tea Trail
        </h1>
        <p className="text-lg text-gray-700 text-center mb-4">
          Discover the best bubble tea spots near you and join our tea-loving community!
        </p>
        <div className="flex flex-row justify-center space-x-6 mt-4">
          <Button
            label="Sign Up"
            path="/signup"
          />
          <Button
            label="Login"
            path="/login"
          />
        </div>
      </div>
    </Card>
  );
}

export default Home;
