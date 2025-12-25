import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path ? { color: 'var(--primary)', fontWeight: 'bold' } : {};
    };

    return (
        <header style={styles.header}>
            <div className="container" style={styles.navContainer}>
                <Link to="/" style={styles.logo}>
                    Resume<span style={{ color: 'var(--primary)' }}>Showcase</span>
                </Link>

                <nav>
                    <ul style={styles.navList}>
                        <li>
                            <Link to="/" style={isActive('/')}>Home</Link>
                        </li>
                        <li>
                            <Link to="/resume" style={isActive('/resume')}>Resume</Link>
                        </li>
                        <li>
                            <Link to="/blog" style={isActive('/blog')}>Blog</Link>
                        </li>
                        <li>
                            <Link to="/contact" style={isActive('/contact')}>Contact</Link>
                        </li>
                        <li>
                            <button
                                onClick={toggleTheme}
                                style={styles.themeBtn}
                                aria-label="Toggle Theme"
                            >
                                {theme === 'light' ? '🌙' : '☀️'}
                            </button>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

const styles = {
    header: {
        height: 'var(--header-height)',
        borderBottom: '1px solid var(--border)',
        backgroundColor: 'var(--surface)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
    },
    navContainer: {
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    logo: {
        fontSize: '1.5rem',
        fontWeight: '800',
        letterSpacing: '-1px',
    },
    navList: {
        display: 'flex',
        alignItems: 'center',
        gap: '2rem',
    },
    themeBtn: {
        background: 'transparent',
        fontSize: '1.25rem',
        padding: '4px',
    }
};

export default Navbar;
