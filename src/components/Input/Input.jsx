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
        withError = true,
        leftIcon,
        ...rest
    } = props;

    const generatedId = useId();
    const id = externalId || generatedId;

    return (
        <div className={clsx(styles.inputBox, className)}>
            {label && (
                <label htmlFor={id} className={styles.label}>
                    {label}
                </label>
            )}

            <div className={styles.inputWrapper}>
                {leftIcon && (
                    <label htmlFor={id} className={styles.leftIcon}>
                        {leftIcon}
                    </label>
                )}

                <input
                    id={id}
                    ref={ref}
                    onChange={onChange}
                    className={clsx(styles.input, {
                        [styles.withIcon]: leftIcon,
                        [styles.error]: error,
                    })}
                    placeholder={placeholder}
                    {...rest}
                />
            </div>


            {(error || withError) ? (
                <p className={clsx(styles.errorMessage)}>
                    {error}
                </p>
            ) : null}
        </div>
    );
});

export default Input;