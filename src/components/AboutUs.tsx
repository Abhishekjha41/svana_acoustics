import { motion } from 'framer-motion';
import styles from './AboutUs.module.css';

export const AboutUs = () => {
  return (
    <section id="about" className={`section-padding ${styles.aboutSection}`}>
      <div className="container">
        <div className={styles.aboutGrid}>
          <motion.div 
            className={styles.content}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Pioneering <br/><span className="text-gradient">Underwater Acoustics</span></h2>
            
            <p className={styles.mission}>
              Our mission is to democratize high-fidelity underwater exploration through cutting-edge, accessible sonar technology.
            </p>
            
            <p className={styles.description}>
              Founded by a team of marine technologists and acoustic engineers, Svana Acoustics bridges the gap between premium performance and operational efficiency. We design systems that integrate effortlessly into modern uncrewed surface vessels (USVs) and autonomous underwater vehicles (AUVs).
            </p>

            <div className={styles.statsGrid}>
              <div className={styles.statItem}>
                <div className={styles.statValue}>100%</div>
                <div className={styles.statLabel}>Designed & Built in India</div>
              </div>
              <div className={styles.statItem}>
                <div className={styles.statValue}>IHO</div>
                <div className={styles.statLabel}>Survey Grade Accuracy</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className={styles.visualSide}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
             <div className={styles.glowOrb} />
             <div style={{ position: 'absolute', fontFamily: 'var(--font-heading)', fontSize: '5rem', fontWeight: 800, color: 'rgba(255,255,255,0.05)', letterSpacing: '4px' }}>SVANA</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
