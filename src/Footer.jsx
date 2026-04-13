export default function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© {new Date().getFullYear()} User Gallery • Built with React</p>
    </footer>
  );
}

const styles = {
  footer: {
    textAlign: "center",
    padding: "1px",
    marginTop: "5px",
    background: "#111",
    color: "#fff",
  },
};