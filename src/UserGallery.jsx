import { use, useState } from "react";
import { fetchUsers } from "./api";
import UserCard from "./UserCard";

const usersPromise = fetchUsers();

export default function UserGallery() {
  const users = use(usersPromise);
  const [index, setIndex] = useState(0);

  const nextUser = () => {
    setIndex((prev) => (prev + 1) % users.length);
  };

  const prevUser = () => {
    setIndex((prev) =>
      prev === 0 ? users.length - 1 : prev - 1
    );
  };

  return (
    <div style={styles.container}>
      <UserCard user={users[index]} />

      <div style={styles.buttons}>
        <button onClick={prevUser}>⬅ Previous</button>
        <button onClick={nextUser}>Next ➡</button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px",
  },
  buttons: {
    marginTop: "20px",
    display: "flex",
    gap: "15px",
  },
};