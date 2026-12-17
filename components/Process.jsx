'use client';

import { useEffect, useRef, useState } from 'react';
import { SectionHeading } from './UI';
import Icon from './Icon';
import styles from './Process.module.css';

const steps = [
  ['Globe2', 'Plan', 'Map the best route and mode for your shipment.'],
  ['FileCheck2', 'Clear', 'Coordinate customs, permits and documentation.'],
  ['Warehouse', 'Store', 'Keep goods at the right temperature with inventory visibility.'],
  ['Truck', 'Deliver', 'Coordinate final delivery and shipment tracking.'],
];

export default function Process() {
  const sequenceRef = useRef(null);
  // Fully visible on the server, without JavaScript, and for reduced-motion users.
  const [phase, setPhase] = useState('complete');

  useEffect(() => {
    const sequence = sequenceRef.current;
    if (!sequence || !('IntersectionObserver' in window)) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;

    let started = false;
    let observer;
    let timer;
    const start = () => {
      if (started) return;
      started = true;
      observer?.disconnect();
      setPhase('running');
      timer = window.setTimeout(() => setPhase('complete'), 3600);
    };

    setPhase('pending');
    observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start();
    }, { threshold: 0.25 });
    observer.observe(sequence);

    const handleMotionChange = (event) => {
      if (event.matches) {
        observer.disconnect();
        window.clearTimeout(timer);
        started = true;
        setPhase('complete');
      }
    };
    motion.addEventListener('change', handleMotionChange);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      motion.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <section className="section process">
      <div className="container">
        <SectionHeading
          label="How we work"
          title="One partner from origin to destination."
          center
        />
        <ol ref={sequenceRef} className={styles.sequence} data-phase={phase}>
          {steps.map(([icon, title, copy], i) => (
            <li key={title} className={styles.step} style={{ '--step': i }}>
              {i < steps.length - 1 && (
                <span className={styles.connector} aria-hidden="true">
                  <span className={styles.progress} />
                </span>
              )}
              <span className={styles.icon}>
                <Icon name={icon} size={28} />
              </span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
