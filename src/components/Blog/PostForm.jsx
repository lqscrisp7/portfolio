import { useState } from 'react';

const PostForm = ({ onAdd }) => {
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title || !body) return;

        setIsSubmitting(true);
        await onAdd({ title, body, userId: 1 });
        setTitle('');
        setBody('');
        setIsSubmitting(false);
    };

    return (
        <form onSubmit={handleSubmit} className="card" style={styles.form}>
            <h3 style={{ marginBottom: '1rem' }}>Create New Post</h3>
            <div style={styles.group}>
                <label htmlFor="title" style={styles.label}>Title</label>
                <input
                    id="title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    style={styles.input}
                    placeholder="Enter post title..."
                    required
                />
            </div>
            <div style={styles.group}>
                <label htmlFor="body" style={styles.label}>Content</label>
                <textarea
                    id="body"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    style={{ ...styles.input, minHeight: '100px', resize: 'vertical' }}
                    placeholder="What's on your mind?"
                    required
                />
            </div>
            <button type="submit" className="btn" disabled={isSubmitting}>
                {isSubmitting ? 'Posting...' : 'Post'}
            </button>
        </form>
    );
};

const styles = {
    form: {
        marginBottom: '2rem',
        border: '1px solid var(--primary)',
    },
    group: {
        marginBottom: '1rem',
    },
    label: {
        display: 'block',
        marginBottom: '0.5rem',
        fontWeight: '500',
        color: 'var(--text)',
    },
    input: {
        width: '100%',
        padding: '0.75rem',
        borderRadius: 'var(--radius)',
        border: '1px solid var(--border)',
        backgroundColor: 'var(--bg)',
        color: 'var(--text)',
        fontFamily: 'inherit',
    },
};

export default PostForm;
