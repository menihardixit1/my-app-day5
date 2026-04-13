export default function UserCard({ user }) {
  return (
    <div style={styles.card} className="card">
      <img
        src={`https://i.pravatar.cc/150?img=${user.id}`}
        alt="avatar"
        style={styles.avatar}
      />

      <p style={styles.username}>{user.name}</p>
      <p style={styles.uname}>@{user.username}</p>

      <div style={styles.info}>
        <p>{user.email}</p>
        <p>{user.phone}</p>
        <p>{user.website}</p>
      </div>
    </div>
  );
}

const styles = {
  card: {
    width: "320px",
    padding: "2px",
    borderRadius: "20px",
    textAlign: "center",
    background: "#fff",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    transition: "all 0.3s ease",
  },
  avatar: {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    marginBottom: "15px",
  },
  username: {
    fontSize: "18px",
  },
  uname: {
    fontSize: "16px",
  },
  info: {
    marginTop: "10px",
    fontSize: "14px",
    color: "#555",
  },
};