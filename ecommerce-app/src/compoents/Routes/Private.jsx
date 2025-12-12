import { useState, useEffect } from "react";
import { useAuth } from "../../context/auth";
import { Outlet,Navigate } from "react-router-dom";
import axios from "axios";
import Spinner from "./Spinner";

export default function PrivateRoute() {
  const [ok, setOk] = useState(false);
  const [auth] = useAuth();

  useEffect(() => {
    const authCheck = async () => {
      try {
            const res = await axios.get("http://localhost:8080/api/v1/auth/dashboard");
            if (res.data.ok || res.data.success) {  // adjust this based on backend
                setOk(true);
            } else {
                setOk(false);
            }
      } catch (error) {
        setOk(false);
      }
    };

    if (auth?.token) authCheck();
  }, [auth?.token]);

// still loading
  if (ok === null) return <Spinner />;

  // not logged in → redirect to login
  if (ok === false) return <Navigate to="/login" />;

  // logged in → show dashboard
  return <Outlet />;
}
