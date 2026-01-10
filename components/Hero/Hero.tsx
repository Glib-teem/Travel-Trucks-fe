// components/Hero/Hero.tsx
'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Button from '../Button/Button';
import styles from './Hero.module.css';

export const Hero: React.FC = () => {
  const router = useRouter();

  const handleViewNow = () => {
    router.push('/catalog');
  };

  return (
    <section className={styles.hero}>
      <div className={styles.background}>
        <Image
          src="/images/picture.jpg"
          alt="Camper van at sunset"
          fill
          priority
          quality={90}
          className={styles.backgroundImage}
          sizes="100vw"
        />
      </div>

      <div className={styles.content}>
        <h1 className={styles.title}>Campers of your dreams</h1>
        <p className={styles.subtitle}>
          You can find everything you want in our catalog
        </p>
        <Button onClick={handleViewNow}>View Now</Button>
      </div>
    </section>
  );
};

export default Hero;
