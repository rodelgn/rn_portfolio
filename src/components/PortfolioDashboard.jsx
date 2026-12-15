import { useMemo, useState } from 'react';
import Swal from 'sweetalert2';
import NavMenu from './NavMenu';
import WorkExperience from './WorkExperience';
import cards from './project-card';
import RodelResume from '/src/assets/file/Rodel-Nercuit-Resume.pdf';
import './styles.css';
import './styles/dashboard.css';

const navItems = [
    { id: 'experience', label: 'Work Log', shortLabel: 'Work', icon: 'fa fa-briefcase' },
    { id: 'overview', label: 'About Me', icon: 'fa fa-user' },
    { id: 'skills', label: 'Tech Stack', shortLabel: 'Stack', icon: 'fa fa-layer-group' },
    { id: 'projects', label: 'Project Records', shortLabel: 'Projects', icon: 'fa fa-folder-open' },
    { id: 'contact', label: 'Contact', icon: 'fa fa-paper-plane' },
];

const skillGroups = [
    {
        title: 'Frontend',
        items: [
            'HTML',
            'CSS',
            'JavaScript',
            'TypeScript',
            'React',
            'Next.js',
            'jQuery',
            'Tailwind CSS',
            'Bootstrap',
            'Leaflet.js',
        ],
    },
    {
        title: 'Backend & APIs',
        items: [
            'Node.js',
            'Express.js',
            'Python',
            'FastAPI',
            'REST APIs',
            'EJS',
        ],
    },
    {
        title: 'Databases & ORMs',
        items: [
            'PostgreSQL',
            'MongoDB',
            'SQLAlchemy',
            'Alembic',
            'PostGIS',
        ],
    },
    {
        title: 'Developer Tools',
        items: [
            'Git',
            'GitHub',
        ],
    },
    {
        title: 'Platforms & Business Tools',
        items: [
            'Duda',
            'Salesforce',
            'Salesloft',
            'Trello',
            'Asana',
            'Google Docs',
            'Google Analytics',
            'Google Search Console',
            'Microsoft Office',
        ],
    },
];

const quickStats = [
    { label: 'Recent role', value: 'GIS and Frontend Developer' },
    { label: 'Recent Tech Stack', value: 'Next.js, Tailwind CSS, Python, FastAPI, SQLAlchemy, PostgreSQL and Alembic' },
    { label: 'Strongest fit', value: 'Web apps with maps' },
];

const profileLinks = [
    {
        label: 'GitHub',
        href: 'https://github.com/rodelgn',
        icon: 'fab fa-github',
    },
    {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/rodel-jr-nercuit-7395b5195/',
        icon: 'fab fa-linkedin',
    },
    {
        label: 'Certificate',
        href: 'https://www.udemy.com/certificate/UC-e7563810-1c13-4b76-8b19-58966e53a70e/',
        icon: 'fa fa-certificate',
    },
];

function PortfolioDashboard() {
    const [activeSection, setActiveSection] = useState('overview');
    const [slideDirection, setSlideDirection] = useState('forward');
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [isSending, setIsSending] = useState(false);
    const [isResumeOpen, setIsResumeOpen] = useState(false);

    const activeItem = useMemo(
        () => navItems.find((item) => item.id === activeSection) || navItems[0],
        [activeSection]
    );

    const handleSectionChange = (nextSection) => {
        if (nextSection === activeSection) {
            return;
        }

        const currentIndex = navItems.findIndex((item) => item.id === activeSection);
        const nextIndex = navItems.findIndex((item) => item.id === nextSection);
        setSlideDirection(nextIndex > currentIndex ? 'forward' : 'back');
        setActiveSection(nextSection);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleInput = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value,
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setIsSending(true);

        const payload = new FormData(event.target);
        payload.append('access_key', '6dcdfc52-5741-4b97-80fd-bb5f6c4eb487');

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify(Object.fromEntries(payload)),
            }).then((res) => res.json());

            if (response.success) {
                Swal.fire({
                    title: 'Message Sent!',
                    icon: 'success',
                    background: '#171A20',
                    color: '#F7F5F2',
                    confirmButtonColor: '#F5C542',
                });
                setFormData({ name: '', email: '', message: '' });
            }
        } catch {
            Swal.fire({
                title: 'Message not sent',
                text: 'Please try again in a moment.',
                icon: 'error',
                background: '#171A20',
                color: '#F7F5F2',
                confirmButtonColor: '#F5C542',
            });
        } finally {
            setIsSending(false);
        }
    };

    const renderPanel = () => {
        switch (activeSection) {
            case 'experience':
                return (
                    <PanelFrame
                        eyebrow="Work Log"
                        title="Experience"
                        description="Frontend, GIS, operations, and SEO work from recent and resume-listed roles."
                    >
                        <WorkExperience />
                    </PanelFrame>
                );
            case 'projects':
                return (
                    <PanelFrame
                        eyebrow="Project Records"
                        title="Selected Builds"
                        description="Practical builds focused on maps, productivity, and interactive browser experiences."
                    >
                        <div className="project-records">
                            {cards.map((project) => (
                                <article className="project-record" key={project.id}>
                                    <div className="project-thumb">
                                        <img src={project.image} alt={project.alt} />
                                    </div>
                                    <div className="project-info">
                                        <h3>{project.title}</h3>
                                        <p>{project.paragraph}</p>
                                        <ul className="stack-list" aria-label={`${project.title} technologies`}>
                                            {project.tags.map((tag) => (
                                                <li key={tag}>{tag}</li>
                                            ))}
                                        </ul>
                                        <div className="record-actions">
                                            <a href={project.link} target="_blank" rel="noreferrer">
                                                <i className="fa fa-link" aria-hidden="true"></i>
                                                Live
                                            </a>
                                            <a href={project.githubLink} target="_blank" rel="noreferrer">
                                                <i className="fab fa-github" aria-hidden="true"></i>
                                                Code
                                            </a>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </PanelFrame>
                );
            case 'skills':
                return (
                    <PanelFrame
                        eyebrow="Tech Stack"
                        title="Tools I Use"
                        description="Grouped by how I actually use them: frontend screens, map/data workflows, backend work, and other operations."
                    >
                        <div className="skill-groups">
                            {skillGroups.map((group) => (
                                <section className="skill-group" key={group.title}>
                                    <h3>{group.title}</h3>
                                    <ul className="stack-list">
                                        {group.items.map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                </section>
                            ))}
                        </div>
                    </PanelFrame>
                );
            case 'contact':
                return (
                    <PanelFrame
                        eyebrow="Contact"
                        title="Start a Conversation"
                        description="Frontend work, dashboard interfaces, map-based workflows, and backend-connected web features."
                    >
                        <div className="contact-panel-grid">
                            <div className="contact-notes">
                                <h3>Good fit</h3>
                                <p>Frontend work, dashboard interfaces, map-based workflows, and backend-connected web features.</p>
                                <button type="button" className="primary-action" onClick={() => setIsResumeOpen(true)}>
                                    <i className="fa fa-file-pdf" aria-hidden="true"></i>
                                    View resume
                                </button>
                                <div className="contact-socials" aria-label="Profile links">
                                    {profileLinks.map((link) => (
                                        <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                                            <i className={link.icon} aria-hidden="true"></i>
                                            <span>{link.label}</span>
                                        </a>
                                    ))}
                                </div>
                            </div>
                            <form className="dashboard-form" onSubmit={handleSubmit}>
                                <label htmlFor="name">Full Name</label>
                                <input id="name" name="name" value={formData.name} onChange={handleInput} autoComplete="name" required />
                                <label htmlFor="email">Email Address</label>
                                <input id="email" type="email" name="email" value={formData.email} onChange={handleInput} autoComplete="email" required />
                                <label htmlFor="message">Message</label>
                                <textarea id="message" name="message" rows="5" value={formData.message} onChange={handleInput} required></textarea>
                                <button type="submit" disabled={isSending}>{isSending ? 'Sending...' : 'Send Message'}</button>
                            </form>
                        </div>
                    </PanelFrame>
                );
            case 'overview':
            default:
                return (
                    <PanelFrame
                        eyebrow="Profile"
                        title="Rodel Nercuit"
                        description="Detail-oriented Web Developer with hands-on experience building GIS Tax Mapping web applications for government agencies. Skilled in creating RESTful APIs and responsive web applications using PERN Stack (PostgreSQL, Express.js, React.js, Node.js) and Leaflet.js for interactive geospatial visualization."
                    >
                        <div className="overview-grid">
                            <div className="profile-card">
                                <div className="profile-icon" aria-hidden="true">
                                    <i className="fa fa-code" />
                                </div>
                                <div>
                                    <h3>Full-Stack Developer</h3>
                                    <p>
                                        I build usable web application screens with React.js and Next.js, and I am comfortable around mapping workflows, APIs, and database-backed features.
                                    </p>
                                </div>
                            </div>

                            <div className="overview-notes">
                                <h3>Working Style</h3>
                                <p>
                                    I like building clear screens for records, maps, forms, and review workflows where the interface helps people.
                                </p>
                                <div className="overview-actions">
                                    <button type="button" className="primary-action" onClick={() => handleSectionChange('projects')}>
                                        <i className="fa fa-folder-open" aria-hidden="true"></i>
                                        View projects
                                    </button>
                                    <button type="button" className="secondary-action" onClick={() => setIsResumeOpen(true)}>
                                        <i className="fa fa-file-pdf" aria-hidden="true"></i>
                                        View resume
                                    </button>
                                </div>
                            </div>

                            <div className="quick-stat-grid">
                                {quickStats.map((stat) => (
                                    <div className="quick-stat" key={stat.label}>
                                        <span>{stat.label}</span>
                                        <strong>{stat.value}</strong>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </PanelFrame>
                );
        }
    };

    return (
        <div className="portfolio-shell">
            <NavMenu items={navItems} activeSection={activeSection} onSectionChange={handleSectionChange} />
            <main className="workspace">
                <header className="workspace-topbar">
                    <div>
                        <span>Portfolio Workspace</span>
                        <h1>{activeItem.label}</h1>
                    </div>
                    {/* <button type="button" className="topbar-resume" onClick={downloadResume}>
                        <i className="fa fa-file" aria-hidden="true"></i>
                        Resume
                    </button> */}
                </header>

                <section
                    key={activeSection}
                    className={`workspace-panel slide-${slideDirection}`}
                    aria-live="polite"
                >
                    {renderPanel()}
                </section>
            </main>
            {isResumeOpen && (
                <div className="resume-viewer-backdrop" role="presentation" onClick={() => setIsResumeOpen(false)}>
                    <section
                        className="resume-viewer"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="resume-viewer-title"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <header className="resume-viewer-header">
                            <h2 id="resume-viewer-title">Resume</h2>
                            <button
                                type="button"
                                className="resume-viewer-close"
                                aria-label="Close resume viewer"
                                onClick={() => setIsResumeOpen(false)}
                            >
                                <i className="fa fa-times" aria-hidden="true"></i>
                            </button>
                        </header>
                        <iframe className="resume-viewer-document" src={RodelResume} title="Rodel Nercuit resume" />
                    </section>
                </div>
            )}
        </div>
    );
}

function PanelFrame({ eyebrow, title, description, children }) {
    return (
        <div className="panel-frame">
            <div className="panel-heading">
                <span>{eyebrow}</span>
                <h2>{title}</h2>
                <p>{description}</p>
            </div>
            {children}
        </div>
    );
}

export default PortfolioDashboard;
