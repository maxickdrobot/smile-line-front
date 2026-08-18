import clsx from "clsx";
import Input from "../Input/Input";
import styles from "./SearchUsers.module.scss";
import { useEffect, useState } from "react";
import { useFetch } from "../../hooks/useFetch";
import Loading from "../Loading/Loading";
import User from "../User/User";
import Modal from "../Modal/Modal";

const SearchUsers = ({ refreshKey, onUpdate }) => {
  const [searchString, setSearchString] = useState("");
  const [debounced, setDebounced] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebounced(searchString);
    }, 400);

    return () => clearTimeout(t);
  }, [searchString]);

  const {
    result,
    loading,
    error,
    refetch,
  } = useFetch(
    `http://localhost:3000/api/users/search?searchingString=${debounced}&refresh=${refreshKey}`
  );

  useEffect(() => {
    if (error) {
      setIsModalOpen(true);
    }
  }, [error]);

  const handleChange = (e) => {
    setSearchString(e.target.value);
  };

  const hasSearch = debounced.trim().length > 0;
  const hasUsers = result?.users?.length > 0;

  return (
    <section>
      <div className={clsx("container", styles.searchUsers)}>
        <Input
          className={styles.search}
          onChange={handleChange}
          value={searchString}
          placeholder="Search friends"
          withError={false}
          leftIcon={
            <span className={clsx("icon", styles.searchIcon)}></span>
          }
        />

        {loading && <Loading />}

        {!loading && hasSearch && hasUsers && (
          <ul className={styles.userList}>
            {result.users.map((user) => (
              <li key={user._id}>
                <User
                  user={user}
                  refetch={refetch}
                  onUpdate={onUpdate}
                />
              </li>
            ))}
          </ul>
        )}

        {!loading && hasSearch && !hasUsers && (
          <h2>Users not found</h2>
        )}
      </div>

      <Modal
        type="error"
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      >
        <h2>{error?.message}</h2>
      </Modal>
    </section>
  );
};

export default SearchUsers;