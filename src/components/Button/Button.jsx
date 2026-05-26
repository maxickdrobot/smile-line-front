import styles from "./Button.module.scss";
import clsx from "clsx";

const Button = (props) => {
  const { children, variant = "default", tone = "normal", type = "button", className, ...rest } = props;

  return (
    <button
      type={type}
      className={clsx(styles.button, styles[variant], tone !== "normal" && styles[tone], className)}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
