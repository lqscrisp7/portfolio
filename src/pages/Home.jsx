const Home = () => {
    return (
        <div className="container animate-fade-in">
            <section style={styles.hero}>
                <h1 style={styles.title}>
                    Hello, I'm <span style={{ color: 'var(--primary)' }}>Jia Xuan</span>
                </h1>
                <p style={styles.subtitle}>
                    A Passionate Frontend Developer building modern web and mobile experiences.
                </p>
                <div style={styles.actions}>
                    <a href="/resume" className="btn">View Resume</a>
                    <a href="/contact" className="btn" style={styles.secondaryBtn}>Contact Me</a>
                </div>
            </section>
        </div>
    );
};

const styles = {
    hero: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        minHeight: '60vh',
        gap: '1.5rem',
    },
    title: {
        fontSize: '3.5rem',
        fontWeight: '800',
        lineHeight: 1.2,
        marginBottom: '0.5rem',
    },
    subtitle: {
        fontSize: '1.25rem',
        color: 'var(--text-muted)',
        maxWidth: '750px',
    },
    actions: {
        display: 'flex',
        gap: '1rem',
        marginTop: '1rem',
    },
    secondaryBtn: {
        backgroundColor: 'transparent',
        border: '2px solid var(--primary)',
        color: 'var(--primary)',
    }
};

export default Home;
