import { useState } from "react";
import {useNavigate} from "react-router-dom";
import API from "../api";

function Register (){
    const [name, setName] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    const navigate = useNavigate();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();

        await API.post("/auth/register", {
            name,
            email,
            password,
        });
        navigate("/login");

    };

    return(
        <div className="auth-page">
            <form className="auth-card" onSubmit={handleRegister}>
                <h2>Register</h2>

                <input placeholder="Full Name" onChange={(e)=> setName(e.target.value)}/>
                <input type="email" placeholder="Email" onChange={(e)=> setEmail(e.target.value)} 
                />

                <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

                <button>Register</button>

                
            </form>
        </div>
    );
}
export default Register;