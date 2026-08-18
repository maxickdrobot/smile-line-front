import { useState } from "react";
import avatar from "@/assets/images/avatars/defaultAvatar.png";
import styles from "./User.module.scss";
import { Link } from "react-router";
import { PATHS } from "../../router/routs";
import Button from "../Button/Button";
import clsx from "clsx";
import { friendApi } from "../../api/friendApi/friendApi";
import Modal from "../Modal/Modal";

const User = ({ user, refetch, onUpdate }) => {
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSendRequest = async (userId) => {
    try {
      await friendApi.sendRequest(userId);
      refetch?.();
      onUpdate?.();
    } catch (err) {
      setError(err);
      setIsModalOpen(true);
    }
  };

  const handleCancelRequest = async (requestId) => {
    try {
      await friendApi.cancelRequest(requestId);
      refetch?.();
      onUpdate?.();
    } catch (err) {
      setError(err);
      setIsModalOpen(true);
    }
  };

  const handleAcceptRequest = async (requestId) => {
    try {
      await friendApi.acceptRequest(requestId);
      refetch?.();
      onUpdate?.();
    } catch (err) {
      setError(err);
      setIsModalOpen(true);
    }
  };

  const handleRejectRequest = async (requestId) => {
    try {
      await friendApi.rejectRequest(requestId);
      refetch?.();
      onUpdate?.();
    } catch (err) {
      setError(err);
      setIsModalOpen(true);
    }
  };

  const handleRemoveFriend = async (userId) => {
    try {
      await friendApi.removeFriend(userId);
      refetch?.();
      onUpdate?.();
    } catch (err) {
      setError(err);
      setIsModalOpen(true);
    }
  };

  const renderButton = (status) => {
    switch (status) {
      case "friends":
        return (
          <Button variant="icon" onClick={() => handleRemoveFriend(user._id)}>
            <span className={clsx("icon", styles.deleteUserIcon)} />
          </Button>
        );

      case "incoming":
        return (
          <>
            <Button variant="icon" onClick={() => handleAcceptRequest(user.requestId)}>
              <span className={clsx("icon", styles.acceptRequstIcon)} />
            </Button>

            <Button variant="icon" onClick={() => handleRejectRequest(user.requestId)}>
              <span className={clsx("icon", styles.deleteUserIcon)} />
            </Button>
          </>
        );

      case "outgoing":
        return (
          <Button
            variant="icon"
            onClick={() => handleCancelRequest(user.requestId)}
          >
            <span className={clsx("icon", styles.cancelRequestIcon)} />
          </Button>
        );

      default:
        return (
          <Button
            variant="icon"
            onClick={() => handleSendRequest(user._id)}
          >
            <span className={clsx("icon", styles.sendRequestIcon)} />
          </Button>
        );
    }
  };

  return (
    <div className={clsx(styles.user, "container")}>
      <Link to={`${PATHS.PROFILE}/${user._id}`} className={styles.userLink}>
        <div className={styles.avatar}>
          {user.avatar ? <img src={user.avatar} /> : <img src={avatar} />}
        </div>

        <div className={styles.info}>
          <h3 className={styles.username}>{user.username}</h3>
          <p className={styles.email}>{user.email}</p>
        </div>
      </Link>

      <div className={styles.controlls}>
        {renderButton(user.relationStatus)}
      </div>

      <Modal
        type="error"
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      >
        <h2>{error?.message}</h2>
      </Modal>
    </div>
  );
};

export default User;