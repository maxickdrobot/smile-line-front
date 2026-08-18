import { useState } from "react";
import SearchUsers from "../../components/SearchUsers/SearchUsers";
import FriendsTabs from "../../components/FriendsTabs/FriendsTabs";

const FriendsPage = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  const triggerRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <>
      <SearchUsers
        refreshKey={refreshKey}
        onUpdate={triggerRefresh}
      />

      <FriendsTabs
        refreshKey={refreshKey}
        onUpdate={triggerRefresh}
      />
    </>
  );
};

export default FriendsPage;