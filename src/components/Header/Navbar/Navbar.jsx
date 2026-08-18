import { NavLink } from "react-router-dom";
import { PATHS } from "../../../router/routs";
import styles from "./Navbar.module.scss";
import clsx from "clsx";

const Navbar = () => {
  return (
    <nav className={styles.nav}>
      <ul className={styles.list}>
        <li className={styles.listItem}>
          <NavLink
            to={PATHS.HOME}
            className={({ isActive }) =>
              clsx(styles.link, isActive && styles.active)
            }
          >
            Line
          </NavLink>
        </li>

        <li className={styles.listItem}>
          <NavLink
            to={PATHS.FRIENDS}
            className={({ isActive }) =>
              clsx(styles.link, isActive && styles.active)
            }
          >
            Friends
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;