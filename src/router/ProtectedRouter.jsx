import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { PATHS } from "./routs";

const ProtectedRoute = ({ children }) => {
  const { user, isAuthChecked } = useSelector((state) => state.auth);

  if (!isAuthChecked) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to={PATHS.LOGIN} replace />;
  }

  return children;
};
export default ProtectedRoute;