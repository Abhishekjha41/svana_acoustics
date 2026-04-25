import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Products.module.css';

export const Products = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const products = [
    {
      id: 1,
      category: 'Hydrographic Survey',
      title: 'Single Beam Echosounder',
      description: 'High-precision depth measurement system engineered for shallow and deep water hydrographic surveys.',
      specs: [
        { label: 'Depth Range', value: '0.5m - 200m' },
        { label: 'Accuracy', value: '±1cm + 0.1% of depth' },
        { label: 'Frequency', value: '200kHz' },
        { label: 'Beam Width', value: '8° conical' },
      ],
      details: 'Integrates seamlessly with most GNSS RTK receivers and data collection software. Built for rugged field conditions while maintaining ultra-low power consumption.'
    },
    {
      id: 2,
      category: 'Autonomous Navigation',
      title: 'Obstacle Avoidance Sonar',
      description: 'Forward-looking multibeam sonar providing real-time 2D acoustic imaging for ROVs and AUVs.',
      specs: [
        { label: 'Range', value: 'Up to 100m' },
        { label: 'Resolution', value: 'High Definition' },
        { label: 'Update Rate', value: 'Up to 15Hz' },
        { label: 'Field of View', value: '120° horizontal' },
      ],
      details: 'Advanced signal processing algorithms deliver clear imaging in zero-visibility conditions, ensuring safe navigation and obstacle detection in complex underwater environments.'
    }
  ];

  return (
    <section id="products" className={`section-padding ${styles.productsSection}`}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Acoustic <span className="text-gradient">Systems</span></h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto' }}>
            Next-generation sonar solutions built for accuracy and reliability in extreme underwater conditions.
          </p>
        </motion.div>

        {products.map((product, index) => (
          <motion.div 
            key={product.id}
            className={`${styles.productCard} ${index % 2 !== 0 ? styles.reverse : ''}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.productImage}>
               {/* Decorative placeholder visual per requirements */}
               <div className={styles.mockImg} style={{ animationDelay: `${index * 0.5}s` }} />
            </div>
            
            <div className={styles.productContent}>
              <div className={styles.productCategory}>{product.category}</div>
              <h3 className={styles.productTitle}>{product.title}</h3>
              <p className={styles.productDesc}>{product.description}</p>
              
              <div className={styles.specsGrid}>
                {product.specs.map(spec => (
                  <div key={spec.label} className={styles.specItem}>
                    <span className={styles.specLabel}>{spec.label}</span>
                    <span className={styles.specValue}>{spec.value}</span>
                  </div>
                ))}
              </div>

              <button 
                className="btn-secondary" 
                onClick={() => toggleExpand(product.id)}
              >
                {expandedId === product.id ? 'Hide Details' : 'View Details'}
              </button>

              <AnimatePresence>
                {expandedId === product.id && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className={styles.expandable}
                  >
                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>{product.details}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
