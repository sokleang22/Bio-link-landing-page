import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import useReveal from './useReveal.js';
import { cx } from './cx.js';
import styles from './About.module.css';

// Skills, facts, and projects live as data so it's easy to add/edit later
// without touching the JSX layout.
const SKILLS = [
  { icon: 'fa-brands fa-html5', name: 'HTML5', pct: 100 },
  { icon: 'fa-brands fa-css3-alt', name: 'CSS3', pct: 100 },
  { icon: 'fa-brands fa-js', name: 'JavaScript', pct: 75 },
  { icon: 'fa-solid fa-chart-bar', name: 'Statistics', pct: 60 },
  { icon: 'fa-brands fa-python', name: 'Python', pct: 70 },
  { icon: 'fa-brands fa-java', name: 'Java', pct: 78 },
  { icon: 'fa-solid fa-database', name: 'SQL', pct: 65 },
  { icon: 'fa-solid fa-mobile-screen', name: 'Responsive Design', pct: 88 },
];

const FACTS = [
  { num: '3+', label: 'Projects\nShipped' },
  { num: '5', label: 'Languages\nLearned' },
  { num: '70%', label: 'Problems\nto Solve' },
  { num: 'Ummm...', label: 'Jes tah tha tha tv dak oy tah ban ban tv\nTon jes ey jbas pg kom jer nhom lmao.' },
];

const PROJECTS = [
  {
    num: '01',
    tags: ['HTML', 'CSS', 'JavaScript'],
    title: 'Social Links Hub',
    desc: 'A polished Linktree-style page with aurora glassmorphism design, animated link cards, dark/light toggle, and clipboard sharing. Mobile-first and fully responsive.',
    links: [
      { to: '/', internal: true, label: 'View Live', icon: 'fa-solid fa-arrow-right' },
      { href: '#', label: 'Source', icon: 'fa-brands fa-github', ghost: true },
    ],
  },
  {
    num: '02',
    tags: ['Research', 'Data', 'Statistics'],
    title: 'Academic Research Presentation',
    desc: 'An end-to-end data analysis project covering hypothesis testing, visualisation, and written findings. Presented to faculty as part of coursework in applied statistics.',
    links: [
      { href: '#', label: 'View Slides', icon: 'fa-solid fa-arrow-right' },
      { href: '#', label: 'Report', icon: 'fa-solid fa-file-lines', ghost: true },
    ],
  },
  {
    num: '03',
    tags: ['Python', 'SQL', 'API'],
    title: 'Data Dashboard',
    desc: 'A placeholder for your next project — a data-driven dashboard pulling from a REST API, rendered with clean charts and a filterable table. Coming soon.',
    links: [{ href: '#', label: 'In Progress', icon: 'fa-solid fa-clock', disabled: true }],
  },
];

export default function About() {
  const rootRef = useRef(null);
  const [navScrolled, setNavScrolled] = useState(false);

  useReveal(rootRef, styles);

  // Smooth scroll for in-page anchor links
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const anchors = root.querySelectorAll('a[href^="#"]');
    const handlers = [];
    anchors.forEach((anchor) => {
      const handler = (e) => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      anchor.addEventListener('click', handler);
      handlers.push([anchor, handler]);
    });
    return () => handlers.forEach(([a, h]) => a.removeEventListener('click', h));
  }, []);

  // Nav background intensifies on scroll
  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div ref={rootRef} className={styles.page}>
      <div className={styles['grid-overlay']} aria-hidden="true"></div>

      <header
        className={styles['site-nav']}
        style={
          navScrolled
            ? { borderBottomColor: 'rgba(0,0,0,0.15)', boxShadow: '0 2px 20px rgba(0,0,0,0.07)' }
            : undefined
        }
      >
        <Link to="/" className={styles['nav-back']}>
          <i className="fa-solid fa-arrow-left"></i>
          <span>Back</span>
        </Link>
        <span className={styles['nav-logo']}>
          About me<span className={styles.dot}>.</span>
        </span>
        <a href="mailto:you@example.com" className={styles['nav-cta']}>
          Contact me
        </a>
      </header>

      <main>
        {/* HERO */}
        <section className={styles.hero} id="hero">
          <div className={styles['hero-inner']}>
            <div className={cx(styles, 'hero-label', 'reveal')}>
              <span className={styles.mono}>// Welcome</span>
            </div>
            <h1 className={cx(styles, 'hero-name', 'reveal')} data-delay="100">
              Ryo
              <br />
              <em>meto</em>
            </h1>
            <p className={cx(styles, 'hero-title', 'reveal')} data-delay="200">
              Aspiring Software Engineer jes tah yy tv ton kert pg
            </p>
            <p className={cx(styles, 'hero-sub', 'reveal')} data-delay="300">
              Building things for the web — one commit at a time and for fun, I just want to build this for improve my skills.
            </p>
            <div className={cx(styles, 'hero-ctas', 'reveal')} data-delay="400">
              <a href="#projects" className={cx(styles, 'btn', 'btn-primary')}>View Projects</a>
              <a href="#contact" className={cx(styles, 'btn', 'btn-ghost')}>Get in Touch</a>
            </div>
          </div>

          <div className={styles['hero-deco']} aria-hidden="true">
            <span className={cx(styles, 'badge', 'badge-1', 'mono')}>Useless sometimes</span>
            <span className={cx(styles, 'badge', 'badge-2', 'mono')}>Born to be yearner</span>
            <span className={cx(styles, 'badge', 'badge-3', 'mono')}>She so perfect</span>
            <span className={cx(styles, 'badge', 'badge-4', 'mono')}>Sl her tah eg</span>
          </div>
        </section>

        {/* ABOUT */}
        <section className={cx(styles, 'about', 'section')} id="about">
          <div className={styles.container}>
            <div className={cx(styles, 'section-label', 'reveal')}>
              <span className={styles.mono}>// 01 — About</span>
            </div>
            <div className={styles['about-grid']}>
              <div className={cx(styles, 'about-photo-col', 'reveal')}>
                <div className={styles['about-photo-frame']}>
                  <img src="/platforms/image/MEEEE.jpg" alt="Your Name" className={styles['about-photo']} />
                  <div className={styles['photo-accent']} aria-hidden="true"></div>
                </div>
                <div className={cx(styles, 'about-status', 'mono', 'reveal')} data-delay="100">
                  <span className={styles['status-dot']}></span> Open to opportunities
                </div>
              </div>
              <div className={styles['about-text-col']}>
                <h2 className={cx(styles, 'section-heading', 'reveal')}>
                  Who I
                  <br />
                  <em>Am</em>
                </h2>
                <p className={cx(styles, 'about-body', 'reveal')} data-delay="100">
                  I'm a software engineering student( nah i'm not sure, i'm not yet become a software engineering) with a
                  genuine passion for problem-solving and building things that are both functional and beautiful. My
                  academic journey has given me a strong foundation in data, algorithms, and the full web stack.
                </p>
                <p className={cx(styles, 'about-body', 'reveal')} data-delay="150">
                  I am a editor of this platform, and also a content creator, I like to create content for social media,
                  and also like to edit videos, and also like to learn new things. I am a student of Computer Science,
                  and I am currently learning web development a lot and i also can create a website too. I am a
                  self-taught developer, and I am always looking for new challenges and opportunities to learn and grow.
                </p>
                <p className={cx(styles, 'about-body', 'reveal')} data-delay="150">
                  Outside of coursework I spend my time experimenting with responsive interfaces, exploring data
                  visualisation, and contributing to small open-source projects. I believe great software lives at the
                  intersection of logic and craft.
                </p>
                <p className={cx(styles, 'about-body', 'reveal')} data-delay="150">
                  In the free time i like editing a videos, and posting on the social media, Play some games, Learn
                  something new, And aslo want to be a content creator too. I like to watching anime, reading manga,
                  comics, and light novel. I also like to listening music, especially lofi music, it's really help me to
                  focus on my work and also relax my mind.
                </p>
                <div className={cx(styles, 'about-facts', 'reveal')} data-delay="200">
                  {FACTS.map((fact) => (
                    <div className={styles.fact} key={fact.num + fact.label}>
                      <span className={styles['fact-num']}>{fact.num}</span>
                      <span className={styles['fact-label']}>
                        {fact.label.split('\n').map((line, i) => (
                          <span key={i}>
                            {line}
                            <br />
                          </span>
                        ))}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className={cx(styles, 'skills', 'section')} id="skills">
          <div className={styles.container}>
            <div className={cx(styles, 'section-label', 'reveal')}>
              <span className={styles.mono}>// 02 — Skills</span>
            </div>
            <h2 className={cx(styles, 'section-heading', 'reveal')}>
              My
              <br />
              <em>Toolkit</em>
            </h2>

            <div className={styles['skills-grid']}>
              {SKILLS.map((skill, i) => (
                <div className={cx(styles, 'skill-card', 'reveal')} data-delay={i * 60} key={skill.name}>
                  <div className={styles['skill-icon']}>
                    <i className={skill.icon}></i>
                  </div>
                  <span className={styles['skill-name']}>{skill.name}</span>
                  <div className={styles['skill-bar']}>
                    <div className={styles['skill-fill']} style={{ '--pct': `${skill.pct}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className={cx(styles, 'projects', 'section')} id="projects">
          <div className={styles.container}>
            <div className={cx(styles, 'section-label', 'reveal')}>
              <span className={styles.mono}>// 03 — Projects</span>
            </div>
            <h2 className={cx(styles, 'section-heading', 'reveal')}>
              Recent
              <br />
              <em>Work</em>
            </h2>

            <div className={styles['projects-grid']}>
              {PROJECTS.map((project, i) => (
                <article className={cx(styles, 'project-card', 'reveal')} data-delay={i * 100} key={project.title}>
                  <div className={cx(styles, 'project-num', 'mono')}>{project.num}</div>
                  <div className={styles['project-tags']}>
                    {project.tags.map((tag) => (
                      <span className={styles.tag} key={tag}>{tag}</span>
                    ))}
                  </div>
                  <h3 className={styles['project-title']}>{project.title}</h3>
                  <p className={styles['project-desc']}>{project.desc}</p>
                  <div className={styles['project-footer']}>
                    {project.links.map((link) =>
                      link.internal ? (
                        <Link to={link.to} className={styles['project-link']} key={link.label}>
                          <span>{link.label}</span>
                          <i className={link.icon}></i>
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          className={cx(
                            styles,
                            'project-link',
                            link.ghost && 'project-link-ghost',
                            link.disabled && 'project-link-disabled'
                          )}
                          key={link.label}
                        >
                          <span>{link.label}</span>
                          <i className={link.icon}></i>
                        </a>
                      )
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className={cx(styles, 'contact', 'section')} id="contact">
          <div className={styles.container}>
            <div className={cx(styles, 'section-label', 'reveal')}>
              <span className={styles.mono}>// 04 — Contact</span>
            </div>
            <h2 className={cx(styles, 'section-heading', 'reveal')}>
              Let's
              <br />
              <em>Talk</em>
            </h2>
            <p className={cx(styles, 'contact-sub', 'reveal')} data-delay="100">
              Whether it's a project, an opportunity, or just a hello — my inbox is always open. You guys can contact to
              me for work or just want to ask some questions, you guys can contact to me on another social media, or
              just send me an email, i will try to reply as soon as possible. I also want to be a content creator, so if
              you have any suggestions for me, please let me know. I really appreciate it.
            </p>
            <div className={cx(styles, 'contact-actions', 'reveal')} data-delay="200">
              <a href="mailto:ryometo22@gmail.com" className={cx(styles, 'btn', 'btn-primary', 'btn-large')}>
                <i className="fa-solid fa-envelope"></i>
                ryometo22@gmail.com
              </a>
              <Link to="/" className={cx(styles, 'btn', 'btn-outline', 'btn-large')}>
                <i className="fa-solid fa-arrow-left"></i>
                Back to My Links
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles['site-footer']}>
        <span className={styles.mono}>© {new Date().getFullYear()} Ryometo — Built just for fun and improvement skills.</span>
        <div className={styles['footer-links']}>
          <a href="https://github.com/sokleangkun400" target="_blank" rel="noopener" aria-label="GitHub">
            <i className="fa-brands fa-github"></i>
          </a>
          <a href="https://linkedin.com/in/yourhandle" target="_blank" rel="noopener" aria-label="LinkedIn">
            <i className="fa-brands fa-linkedin-in"></i>
          </a>
        </div>
      </footer>
    </div>
  );
}
