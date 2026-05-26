import { Navigate, replace, useNavigate, useSearchParams } from "react-router-dom";
import { useFetch } from "@/hooks/useFetch";
import Modal from "@/components/Modal/Modal";
import { useEffect, useState } from "react";
import Loading from "@/components/Loading/Loading";
import { PATHS } from "../../router/routs";

const Verification = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const navigate = useNavigate();

  const { result, loading, error } = useFetch(
    token
      ? `http://localhost:3000/api/users/verify-email/${token}`
      : null
  );

  if (!token) {
    return <h2>Invalid verification link</h2>;
  }

  if (loading) {
    return <Loading />;
  }

  if (result) {
    return <Navigate to={PATHS.LOGIN} replace />;
  }

  return (
    <>
      <h1>Verification email</h1>

      {error && (
        <Modal
          type="error"
          isOpen={true}
          onClose={() => navigate(PATHS.LOGIN, { replace: true })}
        >
          <h2>{error.message}</h2>
        </Modal>
      )}
    </>
  );
};

export default Verification;
