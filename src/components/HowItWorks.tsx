import { motion } from 'framer-motion';
import { Volume2, ArrowDownUp, Cpu, LineChart } from 'lucide-react';
import styles from './HowItWorks.module.css';

export const HowItWorks = () => {
  const steps = [
    {
      title: 'Emit Pulse',
      desc: 'Transducer emits targeted acoustic waves into the water column.',
      icon: <Volume2 size={32} />
    },
    {
      title: 'Reflection',
      desc: 'Waves bounce off the seabed or submerged objects and return.',
      icon: <ArrowDownUp size={32} />
    },
    {
      title: 'Processing',
      desc: 'Advanced algorithms filter noise and calculate precise depth/distance.',
      icon: <Cpu size={32} />
    },
    {
      title: 'Output',
      desc: 'Clean bathymetric data streamed to navigation or survey software.',
      icon: <LineChart size={32} />
    }
  ];

  return (
    <section className={`section-padding ${styles.howItWorksSection}`}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center' }}
        >
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>How It <span className="text-gradient">Works</span></h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto' }}>
            The core principles behind our robust sonar technology.
          </p>
        </motion.div>

        <div className={styles.timeline}>
          <div className={styles.timelineLine} />
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              className={styles.step}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <div className={styles.stepIcon}>
                {step.icon}
              </div>
              <div className={styles.stepContent}>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
