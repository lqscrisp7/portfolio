const SkillBadge = ({ skill }) => {
    return (
        <span style={styles.badge}>
            {skill}
        </span>
    );
};

const styles = {
    badge: {
        display: 'inline-block',
        padding: '0.25rem 0.75rem',
        borderRadius: '20px',
        backgroundColor: 'var(--surface)',
        border: '1px solid var(--border)',
        color: 'var(--text)',
        fontSize: '0.85rem',
        marginRight: '0.5rem',
        marginBottom: '0.5rem',
        fontWeight: '500',
        boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
    }
};

export default SkillBadge;
