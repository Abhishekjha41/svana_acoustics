import styles from './Footer.module.css';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>
          <div className={styles.footerCol}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--primary-cyan)' }} />
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 800, color: 'white' }}>SVANA</span>
            </div>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, maxWidth: '300px' }}>
              Precision sonar systems for hydrography, underwater robotics, and autonomous navigation. Designed and built in India.
            </p>
          </div>
          
          <div className={styles.footerCol}>
            <h4>Products</h4>
            <div className={styles.footerLinks}>
              <a href="#single-beam" className={styles.footerLink}>Single Beam Echosounders</a>
              <a href="#obstacle-avoidance" className={styles.footerLink}>Obstacle Avoidance Sonar</a>
              <a href="#integration" className={styles.footerLink}>ROV / AUV Integration</a>
            </div>
          </div>
          
          <div className={styles.footerCol}>
            <h4>Company</h4>
            <div className={styles.footerLinks}>
              <a href="#about" className={styles.footerLink}>About Us</a>
              <a href="#careers" className={styles.footerLink}>Careers</a>
              <a href="#contact" className={styles.footerLink}>Contact</a>
            </div>
          </div>

          <div className={styles.footerCol}>
            <h4>Legal</h4>
            <div className={styles.footerLinks}>
              <a href="#privacy" className={styles.footerLink}>Privacy Policy</a>
              <a href="#terms" className={styles.footerLink}>Terms of Service</a>
            </div>
          </div>
        </div>
        
        <div className={styles.bottomBar}>
          <p>&copy; {new Date().getFullYear()} Svana Acoustics. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#" className={styles.footerLink}>LinkedIn</a>
            <a href="#" className={styles.footerLink}>Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
