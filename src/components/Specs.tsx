import { motion } from 'framer-motion';
import styles from './Specs.module.css';

export const Specs = () => {
  const specsData = [
    { param: 'Operating Frequency', sysA: '200 kHz', sysB: '400 kHz / 900 kHz (Dual)' },
    { param: 'Depth Capability', sysA: '0.5m to 200m', sysB: '0.1m to 100m' },
    { param: 'Measurement Accuracy', sysA: '±1cm + 0.1% depth', sysB: '15mm resolution' },
    { param: 'Power Consumption', sysA: '< 1.5 W (Active)', sysB: '< 3.0 W' },
    { param: 'Beam Width', sysA: '8° Conical', sysB: '120° H x 20° V' },
    { param: 'Data Interface', sysA: 'RS-232 / RS-485 / Ethernet', sysB: 'Gigabit Ethernet' },
    { param: 'Weight (in air / water)', sysA: '1.2 kg / 0.5 kg', sysB: '2.5 kg / 1.1 kg' },
  ];

  return (
    <section className={`section-padding ${styles.specsSection}`}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center' }}
        >
          <h2 style={{ fontSize: '3rem', margin: 0 }}>System <span className="text-gradient">Specifications</span></h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem', marginTop: '1rem' }}>
            Engineering-grade metrics for robust performance analysis.
          </p>
        </motion.div>

        <motion.div 
          className={styles.tableWrapper}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <table className={styles.specsTable}>
            <thead>
              <tr>
                <th style={{ width: '30%' }}>Parameter</th>
                <th style={{ width: '35%' }}>Single Beam Echosounder</th>
                <th style={{ width: '35%' }}>Obstacle Avoidance Sonar</th>
              </tr>
            </thead>
            <tbody>
              {specsData.map((row, index) => (
                <tr key={index}>
                  <td className={styles.paramName}>{row.param}</td>
                  <td><span className={styles.specBadge}>{row.sysA}</span></td>
                  <td><span className={styles.specBadge}>{row.sysB}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
};
