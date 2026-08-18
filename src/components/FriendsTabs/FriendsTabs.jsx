import { useEffect, useState } from "react";
import styles from "./FriendsTabs.module.scss";
import clsx from "clsx";
import { useFetch } from "../../hooks/useFetch";
import User from "../User/User";
import Loading from "../Loading/Loading";
import Modal from "../Modal/Modal";

const FriendsTabs = ({ refreshKey, onUpdate }) => {
  const [tab, setTab] = useState("friends");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getUrl = (tab) => {
    switch (tab) {
      case "friends":
        return "/friends";
      case "incoming":
        return "/friends/requests/incoming";
      case "outgoing":
        return "/friends/requests/outgoing";
      default:
        return "/friends";
    }
  };

  const getEmptyMessage = (tab) => {
    switch (tab) {
      case "friends":
        return "You don't have friends yet";
      case "incoming":
        return "No incoming requests";
      case "outgoing":
        return "No sent requests";
      default:
        return "No data";
    }
  };

  const {
    result,
    loading,
    error,
    refetch,
  } = useFetch(
    `http://localhost:3000/api${getUrl(tab)}?refresh=${refreshKey}`
  );

  const {
    result: stats,
    loading: statsLoading,
    refetch: refetchStats,
  } = useFetch(
    `http://localhost:3000/api/friends/stats?refresh=${refreshKey}`
  );

  useEffect(() => {
    refetchStats?.();
  }, [tab]);

  const users = result?.users || result?.friends || [];

  useEffect(() => {
    if (error) {
      setIsModalOpen(true);
    }
  }, [error]);

  return (
    <>
      <div className={styles.tabs}>
        <button
          className={clsx(styles.tab, tab === "friends" && styles.active)}
          onClick={() => setTab("friends")}
        >
          Friends ({statsLoading ? "..." : (stats?.friends ?? 0)})
        </button>

        <button
          className={clsx(styles.tab, tab === "incoming" && styles.active)}
          onClick={() => setTab("incoming")}
        >
          Requests to me ({statsLoading ? "..." : (stats?.incoming ?? 0)})
        </button>

        <button
          className={clsx(styles.tab, tab === "outgoing" && styles.active)}
          onClick={() => setTab("outgoing")}
        >
          My requests ({statsLoading ? "..." : (stats?.outgoing ?? 0)})
        </button>
      </div>

      <section>
        <div className={clsx("container", styles.userContainer)}>
          {loading && <Loading />}

          {!loading &&
            users.map((user) => (
              <User
                key={user._id}
                user={user}
                refetch={refetch}
                onUpdate={onUpdate}
              />
            ))}

          {!loading && users.length === 0 && (
            <p>{getEmptyMessage(tab)}</p>
          )}
        </div>
      </section>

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

export default FriendsTabs;