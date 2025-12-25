import { useState, useEffect } from 'react';
import { fetchResumeData } from '../services/resumeService';
import ResumeCard from '../components/Resume/ResumeCard';
import SkillBadge from '../components/Resume/SkillBadge';

const Resume = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getData = async () => {
            try {
                const result = await fetchResumeData();
                setData(result);
            } catch (error) {
                console.error("Failed to fetch resume data", error);
            } finally {
                setLoading(false);
            }
        };

        getData();
    }, []);

    if (loading) {
        return <div className="container" style={{ textAlign: 'center', marginTop: '2rem' }}>Loading...</div>;
    }

    return (
        <div className="container animate-fade-in">
            <div style={styles.header}>
                <h1 style={styles.name}>{data.profile.name}</h1>
                <p style={styles.title}>{data.profile.title}</p>
                <p style={{ color: 'var(--text-muted)' }}>{data.profile.location} • {data.profile.email}</p>
                <p style={styles.summary}>{data.profile.summary}</p>
            </div>

            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>Experience</h2>
                {data.experience.map(job => (
                    <ResumeCard key={job.id} item={job} />
                ))}
            </div>

            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>Education</h2>
                {data.education.map(edu => (
                    <ResumeCard key={edu.id} item={edu} />
                ))}
            </div>

            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>Skills</h2>
                <div>
                    {data.skills.map((skill, index) => (
                        <SkillBadge key={index} skill={skill} />
                    ))}
                </div>
            </div>
        </div>
    );
};

const styles = {
    header: {
        marginBottom: '2rem',
        borderBottom: '1px solid var(--border)',
        paddingBottom: '2rem',
    },
    name: {
        fontSize: '2.5rem',
        fontWeight: '800',
        lineHeight: '1.2',
    },
    title: {
        fontSize: '1.25rem',
        color: 'var(--primary)',
        fontWeight: '600',
        marginBottom: '0.5rem',
    },
    summary: {
        marginTop: '1rem',
        maxWidth: '800px',
        lineHeight: '1.7',
    },
    section: {
        marginBottom: '2.5rem',
    },
    sectionTitle: {
        fontSize: '1.75rem',
        marginBottom: '1.5rem',
        borderLeft: '4px solid var(--primary)',
        paddingLeft: '1rem',
    }
};

export default Resume;
