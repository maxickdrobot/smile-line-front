import Logo from "../Logo/Logo";
import styles from "./Header.module.scss"
import Navbar from "./Navbar/Navbar";
import AvatarMenu from "./AvatarMenu/AvatarMenu";

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.headerContainer}>
        <Logo size="md" />
        <Navbar />
        <AvatarMenu />
      </div>
    </header>
  );
}

export default Header;