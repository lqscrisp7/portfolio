const ResumeCard = ({ item }) => {
    return (
        <div style={styles.card} className="card">
            <div style={styles.header}>
                <h3 style={styles.role}>{item.role || item.degree}</h3>
                <span style={styles.period}>{item.period || item.year}</span>
            </div>
            <h4 style={styles.company}>{item.company || item.school}</h4>
            <p style={styles.description}>{item.description || `CGPA: ${item.cgpa}`}</p>
        </div>
    );
};

const styles = {
    card: {
        marginBottom: '1rem',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginBottom: '0.25rem',
        flexWrap: 'wrap',
    },
    role: {
        fontSize: '1.25rem',
        color: 'var(--primary)',
    },
    period: {
        fontSize: '0.9rem',
        color: 'var(--text-muted)',
        fontFamily: 'monospace',
    },
    company: {
        fontSize: '1rem',
        marginBottom: '0.5rem',
        fontWeight: '600',
    },
    description: {
        color: 'var(--text-muted)',
        fontSize: '0.95rem',
    }
};

export default ResumeCard;
