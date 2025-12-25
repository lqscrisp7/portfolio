const PostCard = ({ post, onDelete }) => {
    return (
        <div className="card" style={styles.card}>
            <h3 style={styles.title}>{post.title}</h3>
            <p style={styles.body}>{post.body}</p>
            <div style={styles.actions}>
                <button
                    onClick={() => onDelete(post.id)}
                    style={styles.deleteBtn}
                    aria-label="Delete Post"
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

const styles = {
    card: {
        marginBottom: '1rem',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
    },
    title: {
        textTransform: 'capitalize',
        marginBottom: '0.5rem',
        fontSize: '1.25rem',
    },
    body: {
        color: 'var(--text-muted)',
        flex: 1,
        marginBottom: '1rem',
    },
    actions: {
        display: 'flex',
        justifyContent: 'flex-end',
        borderTop: '1px solid var(--border)',
        paddingTop: '0.75rem',
    },
    deleteBtn: {
        padding: '0.25rem 0.5rem',
        fontSize: '0.8rem',
        backgroundColor: '#ef4444',
        color: 'white',
        borderRadius: '4px',
    }
};

export default PostCard;
