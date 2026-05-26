import { Outlet, useNavigate } from "react-router-dom";
import styles from "./AuthLayout.module.scss";
import clsx from "clsx";
import Logo from "../../components/Logo/Logo.jsx";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { PATHS } from "../../router/routs.js";

const AuthLayout = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  return <div className={clsx("wrapper", styles.wrapper)}>
    <Logo size="lg" disabled className={styles.logo} />
    <section className={styles.auth}><Outlet /></section>
  </div>;
};

export default AuthLayout;
