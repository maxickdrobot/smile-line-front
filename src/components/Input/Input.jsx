import { useId, forwardRef } from "react";
import styles from "./Input.module.scss";
import clsx from "clsx";

const Input = forwardRef((props, ref) => {
    const {
        onChange,
        className = "",
        error,
        placeholder = "",
        label = "",
        id: externalId,
        ...rest
    } = props;

    const generatedId = useId();
    const id = externalId || generatedId;

    return (
        <div className={clsx(styles.inputBox, className)}>
            <div className={styles.inputArea}>
                <label htmlFor={id} className={styles.label}>{label}</label>
                <input
                    id={id}
                    ref={ref}
                    onChange={onChange}
                    className={clsx(styles.input, {
                        [styles.error]: error,
                    })}
                    placeholder={placeholder}
                    {...rest}
                />
            </div>

            {error && <p className={styles.errorMessage}>{error}</p>}
        </div>
    );
});

export default Input;