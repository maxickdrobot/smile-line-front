import { Outlet, useNavigate } from "react-router-dom";
import Button from "../../components/Button/Button";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../redux/auth/authThunks";
import { PATHS } from "../../router/routs";
import { useEffect } from "react";
import Header from "../../components/Header/Header";
import styles from "./MainLayout.module.scss";

const MainLayout = () => {
  const dispatch = useDispatch();

  const handleLogout = async () => {
    await dispatch(logout());
  };

  return (
    <div className="wrapper">
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;