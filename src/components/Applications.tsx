import { motion } from 'framer-motion';
import styles from './Applications.module.css';

export const Applications = () => {
  const apps = [
    { title: 'Hydrographic Surveys', desc: 'IHO compliant survey-grade data collection for port, harbor, and coastal mapping operations.' },
    { title: 'Bathymetry Mapping', desc: 'Create accurate 3D topologies of inland waterways and oceans for dredging and environmental studies.' },
    { title: 'Inland Waterways', desc: 'Optimized high-frequency arrays for shallow-water rivers and lakes requiring centimeter-level resolution.' },
    { title: 'Seabed Classification', desc: 'Analyze bottom reflectivity to determine sediment type (sand, rock, mud) for offshore construction.' }
  ];

  return (
    <section className={`section-padding ${styles.applicationsSection}`}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Key <span className="text-gradient">Applications</span></h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '600px' }}>
            Delivering robust performance across diverse sectors.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {apps.map((app, index) => (
            <motion.div 
              key={index} 
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.15 }}
            >
              <div className={styles.cardBackground} />
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{app.title}</h3>
                <p className={styles.cardDesc}>{app.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
