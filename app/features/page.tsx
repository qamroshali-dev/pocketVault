export default function Features() {
    return (
        <div className="page-container">
            <section className="section-container">
                <h1 className="section-title">Built for Performance & Privacy</h1>
                <p className="content-text" style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 4rem auto' }}>
                    PocketVault is designed to be your one-stop solution for managing your expenses and passwords securely, without the bloat of traditional apps.
                </p>

                <div className="feature-grid">
                    <div className="feature-card">
                        <h3>Offline First</h3>
                        <p>Your data never leaves your device. Work with full functionality even without an internet connection.</p>
                    </div>
                    <div className="feature-card">
                        <h3>No Notifications</h3>
                        <p>We believe in focused productivity. No annoying pings, no marketing alerts, just the tools you need.</p>
                    </div>
                    <div className="feature-card">
                        <h3>Encrypted Storage</h3>
                        <p>Every piece of sensitive information is encrypted locally using industry-standard AES-256 encryption.</p>
                    </div>
                    <div className="feature-card">
                        <h3>Simple & Elegant</h3>
                        <p>A minimalist design that prioritizes clarity and ease of use, making security a seamless part of your daily routine.</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
