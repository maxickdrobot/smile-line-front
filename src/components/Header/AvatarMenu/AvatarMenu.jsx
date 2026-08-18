import { useState, useRef, useEffect } from "react";
import clsx from "clsx";
import styles from "./AvatarMenu.module.scss";
import Button from "../../Button/Button";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../../redux/auth/authThunks";
import { NavLink } from "react-router-dom";
import { PATHS } from "../../../router/routs";
import avatar from "@/assets/images/avatars/defaultAvatar.png";

const AvatarMenu = () => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth)

  const toggleMenu = () => setOpen((prev) => !prev);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  const handleLogout = async () => {
    await dispatch(logout());
  };
  return (
    <div className={styles.container} ref={ref}>
      <div className={styles.avatarBox} onClick={toggleMenu}>
        {user.avatar ? <img src={user.avatar} /> : <img src={avatar} />}
      </div>

      {open && (
        <div className={styles.menu}>
          <NavLink className={styles.item} to={PATHS.PROFILE}>Profile</NavLink>
          <NavLink className={styles.item} to={PATHS.SETTINS}>Settings</NavLink>
          <Button tone="reject" className={clsx(styles.logout)} onClick={handleLogout}>
            Exit
          </Button>
        </div>
      )}
    </div>
  );
};

export default AvatarMenu;