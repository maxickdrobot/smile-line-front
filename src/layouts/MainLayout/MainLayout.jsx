import { Outlet, useNavigate } from "react-router-dom";
import Button from "../../components/Button/Button";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../redux/auth/authThunks";
import { PATHS } from "../../router/routs";
import { useEffect } from "react";

const MainLayout = () => {
  const dispatch = useDispatch();

  const handleLogout = async () => {
    await dispatch(logout());
  };

  return (
    <div className="wrapper">
      <header>
        Main header{" "}
        <Button onClick={handleLogout}>
          Logout
        </Button>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;