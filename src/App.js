import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SignUp from './pages/SignUp';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ShopReview from './pages/ShopReview';
import Reviews from './pages/Reviews';
import About from './pages/About';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path = "/login" element = {<Login />} />
        <Route path = "/dashboard" element = {<Dashboard/>}/>
        <Route path = "/shop/:id/review" element = {<ShopReview/>}/>
        <Route path = "/reviews" element = {<Reviews/>}/>
        <Route path = "/about" element = {<About/>}/>
      </Routes>
    </Router>
  );
}

export default App;
