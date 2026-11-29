import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { HiEnvelope } from 'react-icons/hi2';
import { profile } from '../../data/profile';
import '../../css/Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <span className="footer__logo">PG</span>
        <p className="footer__tagline">// building reliable web applications and modernizing enterprise systems</p>
        <div className="footer__social">
          <a href={profile.linkedIn} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="footer__social-link"><FaLinkedin size={18} /></a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="footer__social-link"><FaGithub size={18} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="footer__social-link"><HiEnvelope size={18} /></a>
        </div>
        <p className="footer__copyright">&copy; {new Date().getFullYear()} {profile.name}. Crafted with React.</p>
      </div>
    </footer>
  );
}
