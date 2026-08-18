import { useState, useEffect } from "react";
import Avatar from "../Avatar/Avatar";
import Input from "../Input/Input";
import Button from "../Button/Button";
import CommentItem from "./CommentItem";
import styles from "./CommentsSection.module.scss";

import { postsApi } from "../../api/posts/postsApi";

const CommentsSection = ({
  postId,
  user,
  commentsCount,
  onCommentsCountChange,
  onError
}) => {
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loadingComments, setLoadingComments] = useState(false);

  useEffect(() => {
    loadComments(1);
  }, [postId]);

  const loadComments = async (pageNumber = 1) => {
    try {
      setLoadingComments(true);
      const res = await postsApi.getComments(postId, pageNumber, 5);

      setComments(res.data || []);
      setTotalPages(res.totalPages || 1);
      setPage(pageNumber);
    } catch (err) {
      onError(err);
    } finally {
      setLoadingComments(false);
    }
  };

  const handleAddComment = async () => {
    try {
      if (!commentText.trim()) return;
      await postsApi.createComment(postId, { text: commentText });

      onCommentsCountChange(commentsCount + 1);
      setCommentText("");
      loadComments(1);
    } catch (err) {
      onError(err);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await postsApi.deleteComment(commentId);
      onCommentsCountChange(commentsCount - 1);
      loadComments(page);
      if (comments.length === 1 && page > 1) {
        loadComments(page - 1);
      }
    } catch (err) {
      onError(err);
    }
  };

  const goToPage = (p) => {
    loadComments(p);
  };

  return (
    <>
      <div className={styles.createComment}>
        <Avatar user={user} />
        <Input
          type="text"
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder="Write comment..."
          className={styles.createCommentInp}
          withError={false}
        />
        <Button onClick={handleAddComment} className={styles.createCommentBtn}>
          Send
        </Button>
      </div>

      <div className={styles.comments}>
        {loadingComments && comments.length === 0 ? (
          <p className={styles.loading}>Loading comments...</p>
        ) : comments.length === 0 ? (
          <p className={styles.empty}>No comments yet. Be the first to comment!</p>
        ) : (
          comments.map((c) => (
            <CommentItem
              key={c._id}
              comment={c}
              onDelete={handleDeleteComment}
            />
          ))
        )}

        {totalPages > 1 && (
          <div className={styles.pagination}>
            <button
              onClick={() => goToPage(page - 1)}
              disabled={page === 1}
              className={styles.pageBtn}
            >
              ← Previous
            </button>

            <span className={styles.pageInfo}>
              Page {page} of {totalPages}
            </span>

            <button
              onClick={() => goToPage(page + 1)}
              disabled={page === totalPages}
              className={styles.pageBtn}
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CommentsSection;