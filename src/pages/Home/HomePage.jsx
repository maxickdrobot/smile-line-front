import { useEffect, useState, useRef, useCallback } from "react";
import Loading from "../../components/Loading/Loading";
import Post from "../../components/Post/Post";
import styles from "./HomePage.module.scss";
import AddPost from "../../components/AddPost/AddPost";
import Modal from "../../components/Modal/Modal";

const HomePage = () => {
  const [posts, setPosts] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const lastPostRef = useRef(null);
  const observerRef = useRef(null);
  const isFetchingRef = useRef(false);

  const fetchPosts = useCallback(async () => {
    if (loading || !hasMore || isFetchingRef.current) return;

    isFetchingRef.current = true;
    setLoading(true);

    try {
      const res = await fetch(
        `http://localhost:3000/api/posts?limit=10${cursor ? `&cursor=${encodeURIComponent(JSON.stringify(cursor))}` : ""
        }`,
        {
          credentials: "include",
        }
      );

      const data = await res.json();

      const newPosts = Array.isArray(data.posts) ? data.posts : [];

      setPosts((prev) => {
        const ids = new Set(prev.map((p) => p._id));
        const filtered = newPosts.filter((p) => !ids.has(p._id));
        return [...prev, ...filtered];
      });

      setCursor(data.nextCursor || null);
      setHasMore(Boolean(data.hasMore));

    } catch (err) {
      setError(err);
      setIsModalOpen(true);
    } finally {
      setLoading(false);
      isFetchingRef.current = false;
    }
  }, [cursor, hasMore, loading]);

  useEffect(() => {
    fetchPosts();
  }, []);

  useEffect(() => {
    if (!hasMore || loading) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          fetchPosts();
        }
      },
      {
        rootMargin: "100px",
        threshold: 0.1,
      }
    );

    const el = lastPostRef.current;
    if (el) observer.observe(el);

    return () => observer.disconnect();
  }, [fetchPosts, hasMore, loading, posts.length]);

  const handleDeletePost = useCallback((id) => {
    setPosts((prev) => prev.filter((p) => p._id !== id));
  }, []);

  const handlePostCreated = useCallback((newPost) => {
    setPosts((prev) => [newPost, ...prev]);
  }, []);

  const handleRefresh = useCallback(() => {
    setCursor(null);
    setHasMore(true);
    setPosts([]);
    fetchPosts();
  }, [fetchPosts]);

  return (
    <>
      <section>
        <AddPost
          onPostCreated={handlePostCreated}
        />
      </section>

      <section className={styles.posts}>
        {posts.map((post, index) => {
          const isLast = index === posts.length - 1;

          return (
            <div
              key={post._id}
              ref={isLast ? lastPostRef : null}
              className={styles.post}
            >
              <Post post={post} onDelete={handleDeletePost} />
            </div>
          );
        })}

        {loading && <Loading />}

        {!hasMore && posts.length > 0 && (
          <p style={{ textAlign: "center" }}>
            Більше постів немає
          </p>
        )}

        {!loading && posts.length === 0 && (
          <p style={{ textAlign: "center" }}>
            Постів ще немає
          </p>
        )}
      </section>

      <Modal
        type="error"
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      >
        <h2>{error?.message || "Somethin went wrong"}</h2>
      </Modal>
    </>
  );
};

export default HomePage;