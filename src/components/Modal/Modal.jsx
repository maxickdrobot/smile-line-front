import { useEffect } from "react";
import { createPortal } from "react-dom";
import styles from "./Modal.module.scss";
import Button from "../Button/Button";
import clsx from "clsx";

const modalRoot =
  document.getElementById("modal-root") || document.body;

const Modal = ({ isOpen, onClose, children, type = "info" }) => {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <div className={styles.backdrop} onClick={onClose}>
      <div
        className={clsx(styles.modal, styles[type])}
        onClick={(e) => e.stopPropagation()}
      >
        {children}

        <Button
          className={styles.closeButton}
          tone={type}
          onClick={onClose}
        >
          Close
        </Button>
      </div>
    </div>,
    modalRoot
  );
};

export default Modal;