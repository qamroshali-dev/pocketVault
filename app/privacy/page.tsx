export default function Privacy() {
    return (
        <div className="page-container">
            <section className="section-container">
                <h1 className="section-title">Your Data, Your Control</h1>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <p className="content-text">
                        PocketVault is built on the belief that privacy is a fundamental right. Unlike most apps, we don't track you, we don't profile you, and we definitely don't sell your data.
                    </p>

                    <h2 style={{ fontSize: '1.5rem', margin: '2rem 0 1rem 0' }}>1. No Cloud Collection</h2>
                    <p className="content-text">
                        We do not have servers that store your content. Everything you input stays on your phone. If you delete the app, your data is gone forever (unless you've made a manual backup).
                    </p>

                    <h2 style={{ fontSize: '1.5rem', margin: '2rem 0 1rem 0' }}>2. No Analytics</h2>
                    <p className="content-text">
                        We don't use tracking cookies or analytics SDKs like Firebase or Mixpanel. We don't want to know how you use the app; we just want it to work for you.
                    </p>

                    <h2 style={{ fontSize: '1.5rem', margin: '2rem 0 1rem 0' }}>3. No Notifications</h2>
                    <p className="content-text">
                        We don't send push notifications. We won't nag you to "check your balance" or "update your passwords." You decide when to engage with the app.
                    </p>

                    <h2 style={{ fontSize: '1.5rem', margin: '2rem 0 1rem 0' }}>4. Zero Permissions</h2>
                    <p className="content-text">
                        We only ask for the bare minimum permissions required for local storage and biometric authentication. No contacts, no location, no microphone.
                    </p>
                </div>
            </section>
        </div>
    );
}
