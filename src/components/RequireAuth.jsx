import { Navigate, Outlet, useLocation } from "react-router";

import { useAuth } from "../context/AuthContext.jsx";

function RequireAuth() {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    );
  }

  return <Outlet />;
}

export default RequireAuth;