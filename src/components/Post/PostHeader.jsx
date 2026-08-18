import { Link } from "react-router";
import { FaEllipsisV } from "react-icons/fa";
import Avatar from "../Avatar/Avatar";
import Button from "../Button/Button";
import { PATHS } from "../../router/routs";
import styles from "./PostHeader.module.scss";

const PostHeader = ({ author, isOwner, onDelete, menuRef, openMenu, setOpenMenu }) => {
  return (
    <div className={styles.header}>
      <Link to={`${PATHS.PROFILE}/${author._id}`} className={styles.author}>
        <Avatar user={author} />
        <h3 className={styles.username}>{author?.username}</h3>
      </Link>

      {isOwner && (
        <div className={styles.menuWrapper} ref={menuRef}>
          <Button variant="icon" onClick={() => setOpenMenu((p) => !p)}>
            <FaEllipsisV className={styles.menuBtn} />
          </Button>

          {openMenu && (
            <div className={styles.dropdown}>
              <Button tone="reject" onClick={onDelete} className={styles.deleteBtn}>
                Delete
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PostHeader;