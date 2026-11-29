import { motion } from 'framer-motion';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { HiCpuChip, HiUserGroup, HiRocketLaunch, HiAcademicCap } from 'react-icons/hi2';
import Tilt from 'react-parallax-tilt';
import { profile } from '../../data/profile';
import '../../css/About.css';

const values = [
  { icon: HiCpuChip, title: 'Legacy Modernization', desc: 'Improving existing enterprise applications' },
  { icon: HiUserGroup, title: 'Team Collaboration', desc: 'Working with developers, QA, and stakeholders' },
  { icon: HiRocketLaunch, title: 'Database Performance', desc: 'Optimizing SQL queries and stored procedures' },
  { icon: HiAcademicCap, title: 'AI-Assisted Development', desc: 'Exploring workflows and validating generated code' },
];

export default function About() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div className="about" ref={ref}>
      <motion.div className="about__header" initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
        <span className="about__label">// about</span>
        <h2 className="about__title">A Little About Me</h2>
      </motion.div>

      <div className="about__grid">
        <motion.div className="about__text" initial={{ opacity: 0, x: -30 }} animate={isVisible ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}>
          <p>I have 3+ years of professional software development experience. At <strong>Sencia Canada</strong>, I work across frontend features, application logic, REST API integrations, SQL Server development, and production troubleshooting. I primarily use C#, ASP.NET MVC, ASP.NET Core, and JavaScript.</p>
          <p>At <strong>Tata Consultancy Services</strong>, I built Angular features with TypeScript and JavaScript and supported reporting with SQL Server, Adobe Analytics, and Power BI. I enjoy understanding existing systems, debugging difficult problems, and making legacy code easier to maintain.</p>
          <p>I use Claude Code, GitHub Copilot, Cursor, and ChatGPT to compare implementation approaches, refactor code, investigate bugs, scaffold tests, and improve documentation. I explore prompt design, context management, and agentic workflows, and take responsibility for reviewing generated changes for correctness, security, and maintainability before adopting them.</p>
          <h3>Education</h3>
          <p><strong>Master of Science in Computer Science</strong><br />Lakehead University · Thunder Bay, Ontario, Canada<br />January 2021 – September 2022</p>
          <p><strong>Bachelor of Engineering in Information Technology</strong><br />Gujarat Technological University · Gujarat, India<br />August 2015 – May 2019</p>
          <a className="hero__btn-secondary" href={profile.resume} target="_blank" rel="noopener noreferrer">./resume.pdf</a>
        </motion.div>

        <motion.div className="about__values" initial={{ opacity: 0, x: 30 }} animate={isVisible ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.3 }}>
          {values.map(({ icon: Icon, title, desc }, i) => (
            <Tilt key={title} tiltMaxAngleX={8} tiltMaxAngleY={8} scale={1.02} transitionSpeed={400}>
              <motion.div className="about__value-card" initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}>
                <div className="about__value-icon"><Icon size={18} /></div>
                <h3 className="about__value-title">{title}</h3>
                <p className="about__value-desc">{desc}</p>
              </motion.div>
            </Tilt>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
