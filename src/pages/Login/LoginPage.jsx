import { useDispatch, useSelector } from "react-redux";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "./schema.js";
import Input from "../../components/Input/Input.jsx";
import Button from "../../components/Button/Button.jsx";
import styles from "./LoginPage.module.scss";
import { Link } from "react-router";
import { PATHS } from "../../router/routs.js";
import { login } from "../../redux/auth/authThunks.js";
import { clearAuthModal } from "../../redux/auth/authSlice.js";
import Modal from "../../components/Modal/Modal.jsx";

const LoginPage = () => {
  const dispatch = useDispatch();
  const { loading, modal } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { isValid, errors },
  } = useForm({
    mode: "onBlur",
    resolver: zodResolver(loginSchema),
  });

  const handleSubmitForm = async (data) => {
    dispatch(login(data))
  };

  return (
    <>      <Modal
      isOpen={modal.open}
      onClose={() => dispatch(clearAuthModal())}
      type={modal.type}
    >
      {modal.message}
    </Modal>

      <h2 className={styles.title}>Login</h2>
      <form onSubmit={handleSubmit(handleSubmitForm)} className={styles.form}>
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
        <Button type="submit" className={styles.submit}>
          {loading ? "Loading..." : "Login"}
        </Button>
        <p>You haven’t account? <Link to={PATHS.REGISTER} className={styles.link}>Register</Link> </p>
      </form>
    </>
  );
}

export default LoginPage;