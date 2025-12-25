const Footer = () => {
    return (
        <footer style={styles.footer}>
            <div className="container">
                <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                    © {new Date().getFullYear()} Resume Showcase. Built with React & Vite.
                </p>
            </div>
        </footer>
    );
};

const styles = {
    footer: {
        padding: '2rem 0',
        borderTop: '1px solid var(--border)',
        marginTop: 'auto',
        backgroundColor: 'var(--surface)',
    }
};

export default Footer;
