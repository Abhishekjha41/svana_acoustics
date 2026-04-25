import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.navContainer}`}>
        <div className={styles.logo}>
          <div className={styles.logoIcon} />
          <span className={styles.logoText}>SVANA</span>
        </div>
        <ul className={styles.navLinks}>
          <li><a href="#products" className={styles.navLink}>Products</a></li>
          <li><a href="#features" className={styles.navLink}>Technology</a></li>
          <li><a href="#about" className={styles.navLink}>About</a></li>
          <li>
             <a href="#contact" className="btn-primary" style={{ padding: '0.4rem 1.25rem', fontSize: '0.9rem' }}>Get Quote</a>
          </li>
        </ul>
      </div>
    </nav>
  );
};
