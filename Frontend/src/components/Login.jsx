import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {

 const [email,setEmail]=useState("");
 const [password,setPassword]=useState("");
 const navigate = useNavigate();

const handleLogin = async () => {
  try {
    const res = await axios.post("http://localhost:5000/api/company/login", {
      email,
      password
    });

    if (res.data.firstLogin) {
      localStorage.setItem("companyId", res.data.companyId);
      navigate("/update-password");
    } else {
      navigate("/dashboard");
    }

  } catch (err) {
    alert(err.response?.data?.message || "Login failed");
  }
};

 return(
 <>
 <input onChange={e=>setEmail(e.target.value)} placeholder="Email"/>
 <input onChange={e=>setPassword(e.target.value)} placeholder="Password"/>
 <button onClick={handleLogin}>Login</button>
 </>
 );
}