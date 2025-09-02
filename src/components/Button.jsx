import { useNavigate } from 'react-router-dom';

export default function Button ({ label, path, action }) {
    const navigate = useNavigate();
    return (
        <button className='bg-gradient-to-r from-green-400 via-yellow-300 to-pink-300 text-white font-semibold py-2 px-6 rounded-full shadow hover:scale-105 transition'
        onClick={() => {
            if (action) action();
            if (path) navigate(path);
            }
        }>
            
        {label}
        </button>
    );
}