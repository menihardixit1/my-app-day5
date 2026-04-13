export default function Header() {
    return (
        <header style={styles.header}>
            <p style={styles.user}>User Profile Gallery</p>
        </header>
    );
}

const styles = {
    header: {
        padding: "1px",
        textAlign: "center",
        fontSize: "12px",
        fontWeight: "bold",
        background: "linear-gradient(90deg, #4facfe, #00f2fe)",
        color: "#fff",
    },
    user: {
        fontSize: "16px",
    }
};