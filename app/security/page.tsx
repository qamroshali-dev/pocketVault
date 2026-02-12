export default function Security() {
    return (
        <div className="page-container">
            <section className="section-container">
                <h1 className="section-title">Uncompromising Security</h1>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <p className="content-text">
                        Security is not just a feature of PocketVault; it's the foundation. We've built everything around the principle of <strong>Zero Knowledge</strong>.
                    </p>

                    <h2 style={{ fontSize: '1.8rem', margin: '2rem 0 1rem 0' }}>Local Encryption</h2>
                    <p className="content-text">
                        All your passwords and financial data are encrypted before being stored on your device. We use AES-256-CBC with a user-defined master key, ensuring that even if your device is compromised, your data remains unreadable without your secret key.
                    </p>

                    <h2 style={{ fontSize: '1.8rem', margin: '2rem 0 1rem 0' }}>Open Source Transparency</h2>
                    <p className="content-text">
                        Trust is earned through transparency. PocketVault is fully open-source. Anyone can audit the code to verify our security claims and ensure there are no hidden backdoors.
                    </p>

                    <h2 style={{ fontSize: '1.8rem', margin: '2rem 0 1rem 0' }}>Minimized Attack Surface</h2>
                    <p className="content-text">
                        By eliminating cloud sync and external APIs, we've drastically reduced the possible ways an attacker could access your data. Your device is your vault.
                    </p>
                </div>
            </section>
        </div>
    );
}
