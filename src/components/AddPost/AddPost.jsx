import { useState } from "react";
import { useSelector } from "react-redux";
import styles from "./AddPost.module.scss";
import Button from "../Button/Button";
import { postsApi } from "../../api/posts/postsApi";
import Modal from "../Modal/Modal";
import clsx from "clsx";
import Avatar from "../Avatar/Avatar";

const AddPost = ({ onPostCreated }) => {
  const { user } = useSelector((state) => state.auth);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [text, setText] = useState("");
  const [images, setImages] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImages = (e) => {
    const files = Array.from(e.target.files);

    if (files.length + images.length > 5) {
      alert("Max 5 images allowed");
      return;
    }

    const previews = files.map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }));

    setImages((prev) => [...prev, ...previews]);
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);
      const formData = new FormData();

      formData.append("text", text);

      images.forEach((img) => {
        formData.append("images", img.file);
      });

      const newPost = await postsApi.createPost(formData);

      if (onPostCreated && newPost) {
        onPostCreated(newPost);
      }

      setText("");
      images.forEach(img => URL.revokeObjectURL(img.url));
      setImages([]);

    } catch (err) {
      setError(err);
      setIsModalOpen(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className={clsx("container", styles.addPost)}>
        <div className={styles.row}>
          <Avatar user={user} />
          <div className={styles.inputing}>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="What's on your mind?"
              className={styles.textarea}
              disabled={isSubmitting}
            />
            <label className={styles.upload}>
              <span className={clsx("icon", styles.addIcon)}></span>
              <input
                type="file"
                multiple
                accept="image/*"
                hidden
                onChange={handleImages}
                disabled={isSubmitting}
              />
            </label>
          </div>
        </div>

        {images.length > 0 && (
          <div className={styles.images}>
            {images.map((img, index) => (
              <div key={index} className={styles.imageWrapper}>
                <img src={img.url} />
                <Button
                  variant="icon"
                  className={styles.removeBtn}
                  onClick={() => removeImage(index)}
                  disabled={isSubmitting}
                >
                  ✕
                </Button>
              </div>
            ))}
          </div>
        )}

        <div className={styles.controls}>
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? "Posting..." : "Post"}
          </Button>
        </div>
      </div>

      <Modal
        type="error"
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      >
        <h2>{error?.message}</h2>
      </Modal>
    </>
  );
};

export default AddPost;