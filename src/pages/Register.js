import { useState } from "react"; 
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("user");
    const [storeName, setStoreName] = useState("");
    const [storeAddress, setStoreAddress] = useState("");
    const navigate = useNavigate();

    const handleRegister = async () => {
        try {
            const data = { name, email, password, role };

            if (role === "store_owner") {
                data.storeName = storeName;
                data.storeAddress = storeAddress;
            }

            await axios.post("http://localhost:5000/api/auth/register", data);
            alert("Registration successful! Please login.");
            navigate("/");
        } catch (err) {
            alert("User Allready Available.!");
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <h2 className="auth-title">📝 Register</h2>
                <input type="text" placeholder="Full Name" onChange={(e) => setName(e.target.value)} required />
                <input type="email" placeholder="Email Address" onChange={(e) => setEmail(e.target.value)} required />
                <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} required />

                <select value={role} onChange={(e) => setRole(e.target.value)}>
                    <option value="user">Normal User</option>
                    <option value="store_owner">Store Owner</option>
                </select>

                {role === "store_owner" && (
                    <>
                        <input type="text" placeholder="Store Name" onChange={(e) => setStoreName(e.target.value)} required />
                        <input type="text" placeholder="Store Address" onChange={(e) => setStoreAddress(e.target.value)} required />
                    </>
                )}

                <button className="auth-btn" onClick={handleRegister}>Register</button>
                <p className="auth-footer">Already have an account? <a href="/">Login Here</a></p>
            </div>
        </div>
    );
}

export default Register;
