import { useState, useEffect } from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { HiSun, HiMoon, HiBars3, HiXMark } from 'react-icons/hi2';
import { motion } from 'framer-motion';
import { profile } from '../../data/profile';
import '../../css/Navbar.css';

const navItems = [
    { to: 'about', label: 'about' },
    { to: 'skills', label: 'skills' },
    { to: 'experience', label: 'experience' },
    { to: 'contact', label: 'contact' },
];

export default function Navbar({ theme, toggleTheme }) {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const [activeSection, setActiveSection] = useState(null);
    const navigate = useNavigate();
    const location = useLocation();
    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
            const section = isHome && navItems.findLast(({ to }) =>
                document.getElementById(to)?.getBoundingClientRect().top <= 74
            );
            setActiveSection(section ? section.to : null);
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isHome]);

    return (
        <motion.nav
            className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
            initial={{ y: -72 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6 }}
        >
            <div className="navbar__inner">
                {isHome ? (
                    <ScrollLink to="hero" href="#hero" aria-label="Home" smooth duration={500} className="navbar__logo">PG</ScrollLink>
                ) : (
                    <Link to="/" aria-label="Home" className="navbar__logo" onClick={() => setOpen(false)}>PG</Link>
                )}

                <div className={`navbar__links ${open ? 'navbar__links--open' : ''}`}>
                    {isHome && navItems.map(item => (
                        <ScrollLink
                            key={item.to}
                            to={item.to}
                            href={`#${item.to}`}
                            smooth
                            duration={500}
                            offset={-72}
                            aria-current={activeSection === item.to ? 'location' : undefined}
                            onClick={() => setOpen(false)}
                            className={`navbar__link${activeSection === item.to ? ' active' : ''}`}
                        >
                            {item.label}
                        </ScrollLink>
                    ))}
                    {!isHome && (
                        <Link to="/" className="navbar__link" onClick={() => setOpen(false)}>
                            home
                        </Link>
                    )}
                </div>

                <div className="navbar__actions">
                    <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="navbar__projects-btn">
                        ./resume
                    </a>
                    <button
                        className="navbar__blogs-btn"
                        onClick={() => navigate('/blogs')}
                        title="Blogs"
                    >
                        ./blogs
                    </button>
                    <button
                        className="navbar__projects-btn"
                        onClick={() => navigate('/projects')}
                        title="Projects"
                    >
                        ./projects
                    </button>
                    <button className="navbar__icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
                        {theme === 'dark' ? <HiSun size={18} /> : <HiMoon size={18} />}
                    </button>
                    <button className="navbar__hamburger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
                        {open ? <HiXMark size={22} /> : <HiBars3 size={22} />}
                    </button>
                </div>
            </div>
        </motion.nav>
    );
}
