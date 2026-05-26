import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { registerSchema } from "./schema";
import { PATHS } from "../../router/routs";
import Input from "../../components/Input/Input.jsx";
import Button from "../../components/Button/Button.jsx";
import styles from "./RegisterPage.module.scss"
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import Modal from "../../components/Modal/Modal.jsx";
import { registration } from "../../redux/auth/authThunks.js";
import { clearAuthModal } from "../../redux/auth/authSlice.js";

const RegisterPage = () => {
  const {
    register,
    handleSubmit,
    formState: { isValid, errors },
  } = useForm({
    mode: "onBlur",
    resolver: zodResolver(registerSchema),
  });
  const dispatch = useDispatch();
  const { modal, loading } = useSelector((state) => state.auth);

  const handleSubmitForm = (data) => {
    dispatch(registration(data));
  };
  return (
    <>
      <Modal
        isOpen={modal.open}
        onClose={() => dispatch(clearAuthModal())}
        type={modal.type}
      >
        {modal.message}
      </Modal>

      <h2 className={styles.title}>Register</h2>
      <form onSubmit={handleSubmit(handleSubmitForm)} className={styles.form}>
        <Input
          type="text"
          label="Neme"
          placeholder="Maxim"
          {...register("username")}
          error={errors.username?.message}
          required
        />
        <Input
          type="email"
          label="Email"
          placeholder="example@gmail.com"
          {...register("email")}
          error={errors.email?.message}
          required
        />

        <Input
          type="password"
          label="Password"
          placeholder="******"
          {...register("password")}
          error={errors.password?.message}
          required
        />

        <Input
          type="password"
          label="Confirm password"
          placeholder="******"
          {...register("confirmPassword")}
          error={errors.confirmPassword?.message}
          required
        />
        <Button type="submit" className={styles.submit}>Register</Button>
        <p>You already have account? <Link to={PATHS.LOGIN} className={styles.link}>Login</Link> </p>
      </form>
    </>
  );
}

export default RegisterPage;