import clsx from "clsx";
import styles from "./Avatar.module.scss";
import avatar from "@/assets/images/avatars/defaultAvatar.png";

const Avatar = ({ className, user }) => {
  return (
    <div className={clsx(styles.avatar, className)}>
      {user.avatar ? <img src={user.avatar} /> : <img src={avatar} />}
    </div>
  );
}

export default Avatar;