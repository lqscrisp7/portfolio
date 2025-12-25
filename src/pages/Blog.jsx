import { useState, useEffect } from 'react';
import PostCard from '../components/Blog/PostCard';
import PostForm from '../components/Blog/PostForm';

const Blog = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Initial Fetch (GET)
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts?_limit=10')
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch posts');
                return res.json();
            })
            .then(data => {
                setPosts(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    // Create Post (POST)
    const handleAddPost = async (newPost) => {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
                method: 'POST',
                body: JSON.stringify(newPost),
                headers: {
                    'Content-type': 'application/json; charset=UTF-8',
                },
            });
            const data = await response.json();

            // JSONPlaceholder returns id: 101 always for new posts. 
            // We manually ensure uniqueness for React keys
            const postWithUniqueId = { ...data, id: Date.now() };

            setPosts([postWithUniqueId, ...posts]);
            alert('Post created successfully! (Simulated)');
        } catch (err) {
            alert('Failed to create post');
        }
    };

    // Delete Post (DELETE)
    const handleDeletePost = async (id) => {
        if (!window.confirm('Are you sure you want to delete this post?')) return;

        try {
            await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
                method: 'DELETE',
            });
            setPosts(posts.filter(post => post.id !== id));
        } catch (err) {
            alert('Failed to delete post');
        }
    };

    if (loading) return <div className="container" style={{ textAlign: 'center', marginTop: '2rem' }}>Loading posts...</div>;
    if (error) return <div className="container" style={{ color: 'red', textAlign: 'center', marginTop: '2rem' }}>Error: {error}</div>;

    return (
        <div className="container animate-fade-in">
            <h1 style={{ marginBottom: '1rem' }}>Blog & API Demo</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                This section demonstrates <strong>RESTful API interactions</strong> using <code>fetch</code>.
                <br />
                Requests are sent to <a href="https://jsonplaceholder.typicode.com/" target="_blank" rel="noreferrer" style={{ color: 'var(--primary)' }}>JSONPlaceholder</a>.
            </p>

            <div style={styles.grid}>
                <div style={styles.sidebar}>
                    <PostForm onAdd={handleAddPost} />
                </div>
                <div style={styles.content}>
                    <div style={styles.postsGrid}>
                        {posts.map(post => (
                            <PostCard key={post.id} post={post} onDelete={handleDeletePost} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const styles = {
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
    },
    sidebar: {
        // In a real app this might be sticky or a separate column
    },
    content: {

    },
    postsGrid: {
        display: 'grid',
        gap: '1.5rem',
    }
};

export default Blog;
