import { Navigate, Outlet, useLocation } from "react-router";

import { useAuth } from "../context/AuthContext.jsx";

function RedirectIfSignedIn() {
  const { user } = useAuth();
  const location = useLocation();

  if (user) {
    const from = location.state?.from?.pathname || "/books";
    return <Navigate to={from} replace />;
  }

  return <Outlet />;
}

export default RedirectIfSignedIn;