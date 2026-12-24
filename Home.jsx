import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { cx } from './cx.js';
import styles from './Home.module.css';
import profilePicture from './Ichigo (1).jpeg';

// All the social/link cards live in one array now — add, remove, or
// reorder links by editing this list instead of hunting through JSX.
const LINKS = [
  {
    href: 'https://www.instagram.com/ryometo?igsh=MW05dzZjZjc0eWwyOQ==',
    external: true,
    className: 'link-instagram',
    icon: 'fa-brands fa-instagram',
    platform: 'Instagram',
    handle: '@ryometo',
  },
  {
    href: 'https://t.me/+NPNYv_Wt7g82MWQ9',
    external: true,
    className: 'link-telegram',
    icon: 'fa-brands fa-telegram',
    platform: 'Telegram',
    handle: "Join Telegram mnek 1 pg guys i'll update some information of Anime or myself something...",
  },
  {
    href: 'https://www.facebook.com/share/1E8m2dAgbn/',
    external: true,
    className: 'link-facebook',
    icon: 'fa-brands fa-facebook-f',
    platform: 'Facebook',
    handle: 'Also my Facebook page too. Doch tea knea te help follow muy pg.',
  },
  {
    href: 'https://tiktok.com/@___anime.sl.edit',
    external: true,
    className: 'link-tiktok',
    icon: 'fa-brands fa-tiktok',
    platform: 'TikTok',
    handle: 'Ryometo.',
  },
  // {
  //   // TODO: replace with your real hosted URL for the edits page once you have it
  //   href: 'https://your-edits-site.example.com',
  //   external: true,
  //   className: 'link-jjk',
  //   icon: 'fa-solid fa-film',
  //   platform: 'My Videos Edit',
  //   handle: 'I just want to show some of my videos edit in my Tiktok.',
  // },
  {
    href: '/about',
    external: false,
    className: 'link-portfolio',
    icon: 'fa-solid fa-user',
    platform: 'About Me',
    handle: 'Learn more about me and my some of work.',
  },
  {
    href: 'mailto:ryometo22@gmail.com',
    external: true,
    className: 'link-portfolio',
    icon: 'fa-solid fa-envelope',
    platform: 'Email Me',
    handle: 'ryometo22@gmail.com',
  },
  {
    href: 'https://youtube.com/@animesledit',
    external: true,
    className: 'link-youtube',
    icon: 'fa-brands fa-youtube',
    platform: 'YouTube',
    handle: 'Ryometo.',
  },
];

const THEME_KEY = 'hub-theme';

export default function Home() {
  const [theme, setTheme] = useState('dark');
  const [showToast, setShowToast] = useState(false);
  const toastTimer = useRef(null);

  // ── Init theme: saved preference, then OS preference ──
  useEffect(() => {
    const saved = localStorage.getItem(THEME_KEY);
    const osDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(saved || (osDark ? 'dark' : 'light'));
  }, []);

  // ── Persist theme choice ──
  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  // ── Keep in sync with OS theme changes (only if no saved pref) ──
  useEffect(() => {
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e) => {
      if (!localStorage.getItem(THEME_KEY)) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    };
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  function toggleTheme() {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  }

  async function copyPageURL() {
    const url = window.location.href;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
      } else {
        const ta = document.createElement('textarea');
        ta.value = url;
        ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none;';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      setShowToast(true);
      clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setShowToast(false), 2800);
    } catch (err) {
      console.warn('Copy failed:', err);
      if (navigator.share) navigator.share({ url }).catch(() => {});
    }
  }

  // ── Ripple effect on link cards ──
  // (This dynamically-created element is styled entirely via inline CSS
  // below, so it doesn't need a CSS-module class of its own — just a
  // plain marker class to find/remove the previous ripple.)
  function createRipple(e) {
    const card = e.currentTarget;
    const existing = card.querySelector('.js-ripple');
    if (existing) existing.remove();

    const rect = card.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.6;
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    const ripple = document.createElement('span');
    ripple.className = 'js-ripple';
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.12);
      transform: scale(0);
      animation: ${styles['ripple-out']} 0.55s ease forwards;
      pointer-events: none;
      z-index: 0;
    `;
    card.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  }

  return (
    <div className={styles.page} data-theme={theme}>
      <div className={styles.aurora} aria-hidden="true">
        <div className={cx(styles, 'orb', 'orb-1')}></div>
        <div className={cx(styles, 'orb', 'orb-2')}></div>
        <div className={cx(styles, 'orb', 'orb-3')}></div>
      </div>

      <div className={styles.controls}>
        <button
          className={styles['theme-toggle']}
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title="Toggle theme"
        >
          <i className={theme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun'}></i>
        </button>
        <button className={styles['share-btn']} onClick={copyPageURL} aria-label="Copy link to clipboard" title="Copy link">
          <i className="fa-solid fa-link"></i>
          <span className={styles['share-label']}>Share</span>
        </button>
      </div>

      <div className={cx(styles, 'toast', showToast && 'show')} role="status" aria-live="polite">
        <i className="fa-solid fa-check-circle"></i>
        Link copied to clipboard!
      </div>

      <main className={styles['hub-container']}>
        <div className={styles['profile-section']}>
          <div className={styles['avatar-ring']}>
            <div className={styles.avatar}>
              <img src={profilePicture} alt="Ryometo" />
            </div>
          </div>
          <h1 className={styles['profile-name']}>Ryometo.</h1>
          <p className={styles['profile-bio']}>Content Creator · Developer · Editor</p>
          <div className={styles['profile-divider']}></div>
        </div>

        <nav className={styles['links-nav']} aria-label="Social media links">
          <ul className={styles['links-list']}>
            {LINKS.map((link, i) => (
              <li className={styles['link-item']} style={{ '--i': i + 1 }} key={link.platform + link.href}>
                {link.external ? (
                  <a
                    href={link.href}
                    className={cx(styles, 'link-card', link.className)}
                    target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    aria-label={link.platform}
                    onClick={createRipple}
                  >
                    <LinkCardInner link={link} />
                  </a>
                ) : (
                  <Link
                    to={link.href}
                    className={cx(styles, 'link-card', link.className)}
                    aria-label={link.platform}
                    onClick={createRipple}
                  >
                    <LinkCardInner link={link} />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <footer className={styles['hub-footer']}>
          <p>Made by Nhom Ryometo ng gang · {new Date().getFullYear()}</p>
        </footer>
      </main>
    </div>
  );
}

function LinkCardInner({ link }) {
  return (
    <>
      <span className={styles['link-icon']}>
        <i className={link.icon}></i>
      </span>
      <span className={styles['link-text']}>
        <span className={styles['link-platform']}>{link.platform}</span>
        <span className={styles['link-handle']}>{link.handle}</span>
      </span>
      <span className={styles['link-arrow']}>
        <i className="fa-solid fa-arrow-right"></i>
      </span>
    </>
  );
}
