import {useState } from "react";
import API from "../api";
import {useNavigate } from "react-router-dom";


function login() {

    const[email,setEmail ] = useState("");
    const[password, setPassword] = useState("");


    const navigate =  useNavigate();

    const handleLogin = async (e:React.FormEvent) =>{
        e.preventDefault();

        const res = await API.post("/auth/login", {email,password });

        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));

        navigate("/");
        window.location.reload();
    };

    return(

        <div className="auth-page">
            <form className="auth-card" onSubmit={handleLogin}>
                <h2>Login</h2>

                <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />

                <input type="password" placeholder="Password" onChange={(e)=> setPassword(e.target.value)} />

                <button>Login</button>

            </form>
        </div>
    );
}

export default login;