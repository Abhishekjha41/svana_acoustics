import { motion } from 'framer-motion';
import { Crosshair, Shield, Battery, Waves, Activity, Cpu } from 'lucide-react';
import styles from './Features.module.css';

export const Features = () => {
  const features = [
    {
      title: 'High Precision Measurement',
      desc: 'Achieve survey-grade accuracy with ultra-low noise electronics and advanced acoustic arrays.',
      icon: <Crosshair size={24} />
    },
    {
      title: 'Advanced Signal Processing',
      desc: 'Proprietary algorithms deliver clean, reliable data even in environments with high acoustic interference.',
      icon: <Cpu size={24} />
    },
    {
      title: 'Real-time Data Output',
      desc: 'Seamless streaming of bathymetric metrics via industry-standard protocols directly to your dashboard.',
      icon: <Activity size={24} />
    },
    {
      title: 'Rugged & Compact Design',
      desc: 'Titanium housing with 1000m depth rating ensures durability without compromising on weight and form factor.',
      icon: <Shield size={24} />
    },
    {
      title: 'Low Power Consumption',
      desc: 'Optimized architecture suitable for extended deployments on Autonomous Underwater Vehicles (AUVs).',
      icon: <Battery size={24} />
    },
    {
      title: 'Multi-frequency Operations',
      desc: 'Pulse-compression and CHIRP support for enhanced range resolution in diverse sediment classifications.',
      icon: <Waves size={24} />
    }
  ];

  return (
    <section id="features" className={`section-padding ${styles.featuresSection}`}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '1rem' }}
        >
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Engineered for <span className="text-gradient">Extremes</span></h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto' }}>
            Built from the ground up to solve complex subsea challenges with unparalleled reliability.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className={styles.featureCard}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className={styles.iconWrapper}>
                {feature.icon}
              </div>
              <div>
                <h4 className={styles.featureTitle}>{feature.title}</h4>
                <p className={styles.featureDesc}>{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
