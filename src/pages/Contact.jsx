import { useState } from 'react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState('idle'); // idle, submitting, success, error

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('submitting');

        // Simulate API call
        setTimeout(() => {
            setStatus('success');
            setFormData({ name: '', email: '', message: '' });
        }, 1500);
    };

    return (
        <div className="container animate-fade-in">
            <div style={styles.wrapper}>
                <h1 style={{ marginBottom: '1rem' }}>Get In Touch</h1>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                    Have a question or want to work together? Drop me a message!
                </p>

                {status === 'success' && (
                    <div style={styles.success}>
                        Message sent successfully! I'll get back to you soon.
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div style={styles.group}>
                        <label htmlFor="name" style={styles.label}>Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            style={styles.input}
                            required
                            disabled={status === 'submitting'}
                        />
                    </div>
                    <div style={styles.group}>
                        <label htmlFor="email" style={styles.label}>Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            style={styles.input}
                            required
                            disabled={status === 'submitting'}
                        />
                    </div>
                    <div style={styles.group}>
                        <label htmlFor="message" style={styles.label}>Message</label>
                        <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            style={{ ...styles.input, minHeight: '150px' }}
                            required
                            disabled={status === 'submitting'}
                        />
                    </div>
                    <button
                        type="submit"
                        className="btn"
                        disabled={status === 'submitting'}
                        style={{ width: '100%' }}
                    >
                        {status === 'submitting' ? 'Sending...' : 'Send Message'}
                    </button>
                </form>
            </div>
        </div>
    );
};

const styles = {
    wrapper: {
        maxWidth: '600px',
        margin: '0 auto',
        padding: '2rem 0',
    },
    group: {
        marginBottom: '1.5rem',
    },
    label: {
        display: 'block',
        marginBottom: '0.5rem',
        fontWeight: '500',
    },
    input: {
        width: '100%',
        padding: '0.75rem',
        borderRadius: 'var(--radius)',
        border: '1px solid var(--border)',
        backgroundColor: 'var(--bg)',
        color: 'var(--text)',
        fontFamily: 'inherit',
        fontSize: '1rem',
    },
    success: {
        padding: '1rem',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        color: '#15803d',
        border: '1px solid #86efac',
        borderRadius: 'var(--radius)',
        marginBottom: '2rem',
        textAlign: 'center',
    }
};

export default Contact;
