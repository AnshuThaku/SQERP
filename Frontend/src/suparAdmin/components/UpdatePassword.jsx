import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UpdatePassword() {

  const [password,setPassword] = useState("");
  const [confirm,setConfirm] = useState("");
  const navigate = useNavigate();

  const companyId = localStorage.getItem("companyId");

  const handleUpdate = async ()=>{

    if(password !== confirm){
      alert("Password not match");
      return;
    }

    await axios.post("http://localhost:5000/api/company/update-password",{
      companyId,
      newPassword: password
    });

    alert("Password Updated Successfully");

    navigate("/");
  };

  return (
    <div style={{maxWidth:"400px",margin:"80px auto"}}>

      <h2>Update Password</h2>

      <input
        placeholder="New Password"
        type="password"
        onChange={e=>setPassword(e.target.value)}
      />

      <br/><br/>

      <input
        placeholder="Confirm Password"
        type="password"
        onChange={e=>setConfirm(e.target.value)}
      />

      <br/><br/>

      <button onClick={handleUpdate}>
        Update Password
      </button>

    </div>
  );
}