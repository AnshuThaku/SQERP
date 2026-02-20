import { createBrowserRouter } from "react-router-dom";
import Login from "./suparAdmin/components/Login";
import UpdatePassword from "./suparAdmin/components/UpdatePassword";
import CompanyForm from "./suparAdmin/components/CompanyForm";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
    children: [
      { index: true, element: <Login /> },
      { path: "update-password", element: <UpdatePassword /> },
    ],
  },
  { path: "company", element: <CompanyForm /> }
]);