import { Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import UpdatePassword from "./components/UpdatePassword";
import CompanyForm from "./components/CompanyForm";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login/>}/>
      <Route path="/" element={<CompanyForm/>}/>
      <Route path="/update-password" element={<UpdatePassword/>}/>
    </Routes>
  );
}

export default App;