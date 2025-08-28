import Button from '../components/Button'
import Card from '../components/Card';
import { supabase } from '../utils/supabaseClient';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
function Home() {


  return (
    <Card>
      <h2 className="text-4xl font-bold text-green-700 drop-shadow-lg mb-2">Tea Trail</h2>
      <div className="flex flex-col items-center space-y-4 bg-white bg-opacity-80 rounded-xl shadow-lg p-8">
        <img
          src="https://carmyy.com/wp-content/uploads/2022/01/matcha-bubble-tea-new.jpg"
          alt="Boba Matcha"
          className="w-32 h-32 rounded-full shadow-md mb-2 border-4 border-green-200"
        />
        <div className='flex flex-wrap space-x-4 m-5 p-5'>
          <Button
            label="Sign Up"
            path = "/signup"
          />
          <Button
            label = "Login"
            path = '/login'
          />
        </div>
      </div>
    </Card>
  );
}

export default Home;
