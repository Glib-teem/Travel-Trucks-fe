// components/CamperGallery/CamperGallery.tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Gallery } from '@/types/camper';
import ImageLightbox from '../ImageLightbox/ImageLightbox';
import styles from './CamperGallery.module.css';

interface CamperGalleryProps {
  gallery: Gallery[];
  name: string;
}

export const CamperGallery: React.FC<CamperGalleryProps> = ({
  gallery,
  name,
}) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = gallery.map((img) => img.original);

  // перші 4 фото
  const displayGallery = gallery.slice(0, 4);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const goToNext = () => {
    setCurrentImageIndex((prev) =>
      prev < images.length - 1 ? prev + 1 : prev
    );
  };

  const goToPrev = () => {
    setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  return (
    <>
      <div className={styles.gallery}>
        {displayGallery.map((image, index) => (
          <div
            key={index}
            className={styles.imageWrapper}
            onClick={() => openLightbox(index)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                openLightbox(index);
              }
            }}
          >
            <Image
              src={image.original}
              alt={`${name} - Photo ${index + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 292px"
              className={styles.image}
              priority={index === 0}
            />
            <div className={styles.overlay}>
              <span className={styles.zoomIcon}>🔍</span>
            </div>
          </div>
        ))}
      </div>

      {lightboxOpen && (
        <ImageLightbox
          images={images}
          currentIndex={currentImageIndex}
          onClose={closeLightbox}
          onNext={goToNext}
          onPrev={goToPrev}
          alt={name}
        />
      )}
    </>
  );
};

export default CamperGallery;
