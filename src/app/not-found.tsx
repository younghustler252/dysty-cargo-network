export default function NotFound() {
    return (
        <main
            style={{
                minHeight: "100vh",
                display: "grid",
                placeItems: "center",
                background: "#06152D",
                color: "#fff",
                fontFamily: "Inter, sans-serif"
            }}
        >
            <div style={{ textAlign: "center", padding: "2rem" }}>
                <p style={{ color: "#F47721", letterSpacing: ".2em" }}>DYSTY CARGO NETWORK</p>
                <h1>Page not found</h1>
                <a href="/" style={{ color: "#F47721" }}>Return home</a>
            </div>
        </main>
    );
}
