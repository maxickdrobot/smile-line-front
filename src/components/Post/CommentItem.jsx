import { useState } from "react";
import { useSelector } from "react-redux";
import Avatar from "../Avatar/Avatar";
import Button from "../Button/Button";
import { FaTrash } from "react-icons/fa";
import styles from "./CommentItem.module.scss";

const CommentItem = ({ comment, onDelete }) => {
  const { user } = useSelector((state) => state.auth);
  const [isDeleting, setIsDeleting] = useState(false);

  const isOwner = comment.author?._id === user?.id;

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this comment?")) {
      setIsDeleting(true);
      await onDelete(comment._id);
      setIsDeleting(false);
    }
  };

  return (
    <div className={styles.comment}>
      <Avatar user={comment.author} />
      <div className={styles.commentContent}>
        <div className={styles.commentHeader}>
          <h2 className={styles.username}>{comment.author?.username}</h2>
        </div>
        <p className={styles.text}>{comment.text}</p>
        <p className={styles.date}>
          {new Date(comment.createdAt).toLocaleDateString()}
        </p>
      </div>
      {isOwner && (
        <Button
          variant="icon"
          onClick={handleDelete}
          className={styles.deleteBtn}
          disabled={isDeleting}
        >
          <FaTrash />
        </Button>
      )}
    </div>
  );
};

export default CommentItem;