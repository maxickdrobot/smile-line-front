import clsx from "clsx";
import { PATHS } from "../../router/routs";
import styles from "./Logo.module.scss"
import { Link } from "react-router";

const Logo = ({ disabled = false, size = "md", className = "" }) => {
  return (
    <div className={clsx(styles.logo, styles[`size-${size}`], disabled && styles.disabled, className)}>
      {disabled ? (
        <div className={styles.logoLink}>
          SmileLine
        </div>
      ) : (
        <Link to={PATHS.HOME} className={styles.logoLink}>
          SmileLine
        </Link>
      )}
    </div>
  );
};

export default Logo;