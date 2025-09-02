import React, { useState, useEffect } from "react";
import Card from "../components/Card";
import Button from "../components/Button";
import { supabase } from "../utils/supabaseClient";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
export default function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const [message, setMessage] = useState("");
    

    useEffect(() => {

        const checkSession = async () => {
        const { data } = await supabase.auth.getSession();
        if (data.session && data.session.user) {
            navigate("/dashboard");
        }
        };
        checkSession();

        const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session && session.user) {
            navigate("/dashboard");
        }
        });

        return () => {
        listener.subscription.unsubscribe();
        };
    }, [navigate]);

    const handleLogin = async() => {
        const { data, error } = await supabase.auth.signInWithPassword({email : username, password})
        if (data.user){
            navigate("/dashboard");
        }
        else{
            setMessage(error.message);
        }
    }

    return (
        <Card>
        <Navbar/>
        <div className="flex flex-col items-center justify-center space-y-4 bg-white bg-opacity-80 rounded-xl shadow-lg p-8">
            <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>

            <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full mb-4 p-2 border rounded"
            />

            <input
                type = "password"
                placeholder = "Password"
                value = {password}   
                onChange={(e) => {setPassword(e.target.value)}}
                className="w-full mb-4 p-2 border rounded"
            />

            <Button
            label = "Login"
            action={handleLogin}
            />

            <p>Don't have an account?</p>

            <Button
            label = "Sign Up"
            path="/signup"
            />

            { message ?? (
                <p className="text-red-500 mb-4">{message}</p>
            )}

        </div>
    </Card>
    );
}