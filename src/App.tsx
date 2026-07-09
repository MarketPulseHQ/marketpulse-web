import { APP_CONFIG } from "./config/app";

function App() {
    return (
        <main
            style={{
                minHeight: "100vh",
                display: "grid",
                placeItems: "center",
            }}
        >
            <section
                style={{
                    textAlign: "center",
                }}
            >
                <h1>{APP_CONFIG.name}</h1>

                <p>{APP_CONFIG.tagline}</p>
            </section>
        </main>
    );
}

export default App;