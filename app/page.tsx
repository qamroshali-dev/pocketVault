import Link from "next/link";

export default function Home() {
    return (
        <main style={{ padding: 0 }}>
            {/* Hero Section */}
            <section className="hero" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 2rem' }}>
                <h1 style={{ marginBottom: '1rem' }}>PocketVault</h1>
                <p style={{ maxWidth: '600px', margin: '0 auto' }}>
                    Secure your digital life with elegance. An open-source, beautifully
                    crafted expense tracker and password manager designed for simplicity and security.
                </p>
            </section>

            {/* Features Overview */}
            <section id="features" className="home-section">
                <span className="section-tag">Features</span>
                <h2 className="section-title">Everything you need, nothing you dont</h2>
                <div className="feature-grid">
                    <div className="feature-card">
                        <h3>Offline First</h3>
                        <p>Your data stays on your device. We dont use cloud storage, ensuring maximum privacy and zero latency.</p>
                    </div>
                    <div className="feature-card">
                        <h3>No Account Needed</h3>
                        <p>Start managing your data instantly. No sign-ups, no logins, no personal info collection.</p>
                    </div>
                    <div className="feature-card">
                        <h3>Biometric Lock</h3>
                        <p>Access your vault with Fingerprint or Face ID for a seamless and secure experience.</p>
                    </div>
                </div>
            </section>

            {/* Security Section */}
            <section id="security" className="home-section" style={{ background: 'rgba(255,255,255,0.02)' }}>
                <span className="section-tag">Security</span>
                <h2 className="section-title">Military Grade Encryption</h2>
                <p className="content-text" style={{ textAlign: 'center', maxWidth: '800px' }}>
                    All sensitive data is encrypted using AES-256-CBC. Your master key is never stored;
                    it is used only to derive the encryption keys necessary to unlock your vault.
                </p>
                <Link href="/security" className="nav-link" style={{ marginTop: '2rem', borderBottom: '1px solid var(--accent)' }}>
                    Learn more about our security architecture →
                </Link>
            </section>

            {/* Privacy Section */}
            <section id="privacy" className="home-section">
                <span className="section-tag">Privacy</span>
                <h2 className="section-title">No Tracking. No Ads.</h2>
                <p className="content-text" style={{ textAlign: 'center', maxWidth: '800px' }}>
                    We dont send notifications. We dont use analytics. We dont collect crash reports with personal data.
                    PocketVault is just a tool, not a service that monitors you.
                </p>
                <Link href="/privacy" className="nav-link" style={{ marginTop: '2rem', borderBottom: '1px solid var(--accent)' }}>
                    Read our privacy commitment →
                </Link>
            </section>
        </main>
    );
}
