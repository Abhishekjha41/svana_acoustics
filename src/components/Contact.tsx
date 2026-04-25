import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import styles from './Contact.module.css';

export const Contact = () => {
  return (
    <section id="contact" className={`section-padding ${styles.contactSection}`}>
      <div className="container">
        <div className={styles.contactGrid}>
          <motion.div 
            className={styles.contactInfo}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3>Get in <span className="text-gradient">Touch</span></h3>
            <p>Ready to upgrade your survey capabilities? Contact us for a quote, technical documentation, or to schedule a demo of our systems in action.</p>
            
            <div className={styles.infoItem}>
              <div className={styles.infoIcon}><Mail size={20} /></div>
              <div className={styles.infoText}>
                <h4>Email Us</h4>
                <p>sales@svana-acoustics.com</p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <div className={styles.infoIcon}><Phone size={20} /></div>
              <div className={styles.infoText}>
                <h4>Call Us</h4>
                <p>+91 (0) 123 456 7890</p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <div className={styles.infoIcon}><MapPin size={20} /></div>
              <div className={styles.infoText}>
                <h4>Location</h4>
                <p>Marine Tech Park, Bangalore, India</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className={styles.contactForm}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <form onSubmit={e => e.preventDefault()}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" className={styles.formControl} placeholder="John Doe" />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="company">Company Name</label>
                  <input type="text" id="company" className={styles.formControl} placeholder="Acme Marine Corp" />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div className={styles.formGroup}>
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" className={styles.formControl} placeholder="john@example.com" />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="phone">Phone</label>
                  <input type="tel" id="phone" className={styles.formControl} placeholder="+1 234 567 890" />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="interest">Product Interest</label>
                <select id="interest" className={`${styles.formControl} ${styles.formSelect}`}>
                  <option value="">Select a product...</option>
                  <option value="single-beam">Single Beam Echosounder</option>
                  <option value="obstacle">Obstacle Avoidance Sonar</option>
                  <option value="custom">Custom Integration / R&D</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">Message</label>
                <textarea id="message" className={styles.formControl} placeholder="Tell us about your requirements..."></textarea>
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%' }}>Request Quote</button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
