import clsx from "clsx";
import styles from "./Post.module.scss";
import headerStyles from "./PostHeader.module.scss";
import commentsStyles from "./CommentsSection.module.scss";
import { useSelector } from "react-redux";
import { useEffect, useRef, useState } from "react";

import Button from "../Button/Button";
import Modal from "../Modal/Modal";
import PostHeader from "./PostHeader";
import CommentsSection from "./CommentsSection";

import { postsApi } from "../../api/posts/postsApi";

const Post = ({ post, onDelete }) => {
  const { user } = useSelector((state) => state.auth);
  const isOwner = post?.author?._id === user?.id;
  const menuRef = useRef(null);
  const [openMenu, setOpenMenu] = useState(false);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [likes, setLikes] = useState(post.likes?.length || 0);
  const [isLiked, setIsLiked] = useState(false);
  const [commentsCount, setCommentsCount] = useState(post.commentsCount || 0);

  useEffect(() => {
    if (!user?.id || !post.likes) return;
    setIsLiked(post.likes.includes(user.id));
  }, [post.likes, user]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLikeToggle = async () => {
    try {
      if (isLiked) {
        await postsApi.unlikePost(post._id);
        setLikes((prev) => prev - 1);
      } else {
        await postsApi.likePost(post._id);
        setLikes((prev) => prev + 1);
      }
      setIsLiked((prev) => !prev);
    } catch (err) {
      setError(err);
      setIsModalOpen(true);
    }
  };

  const handleDelete = async () => {
    try {
      await postsApi.deletePost(post._id);
      onDelete?.(post._id);
      setOpenMenu(false);
    } catch (err) {
      setError(err);
      setIsModalOpen(true);
    }
  };

  const handleError = (err) => {
    setError(err);
    setIsModalOpen(true);
  };

  return (
    <div className={clsx("container", styles.post)}>
      <PostHeader
        author={post.author}
        isOwner={isOwner}
        onDelete={handleDelete}
        menuRef={menuRef}
        openMenu={openMenu}
        setOpenMenu={setOpenMenu}
      />

      {post.text && <p className={styles.text}>{post.text}</p>}

      <div className={styles.images}>
        {post.images?.map((img, i) => (
          <img key={img._id || i} src={img.url} alt="" />
        ))}
      </div>

      <div className={styles.controlls}>
        <div className={styles.likeCount}>
          <Button variant="icon" onClick={handleLikeToggle}>
            <span className={clsx("icon", isLiked ? styles.likeIcon : styles.unlikeIcon)} />
          </Button>
          {likes}
        </div>

        <div className={styles.comentsCount}>
          <span className={clsx("icon", styles.comentIcon)} />
          {commentsCount}
        </div>
      </div>

      <CommentsSection
        postId={post._id}
        user={user}
        commentsCount={commentsCount}
        onCommentsCountChange={setCommentsCount}
        onError={handleError}
      />

      <Modal type="error" isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2>{error?.message}</h2>
      </Modal>
    </div>
  );
};

export default Post;