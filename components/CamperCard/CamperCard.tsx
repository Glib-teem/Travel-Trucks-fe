// components/CamperCard/CamperCard.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Camper } from '@/types/camper';
import { formatPrice } from '@/utils/formatPrice';
import { useFavoritesStore } from '@/store/useFavoritesStore';
import Icon from '../Icon/Icon';
import btnStyles from '../Button/Button.module.css';
import styles from './CamperCard.module.css';

interface CamperCardProps {
  camper: Camper;
}

export const CamperCard: React.FC<CamperCardProps> = ({ camper }) => {
  const { toggleFavorite, isFavorite } = useFavoritesStore();
  const favorite = isFavorite(camper.id);

  const mainImage =
    camper.gallery?.[0]?.thumb ||
    camper.gallery?.[0]?.original ||
    'https://via.placeholder.com/292x320?text=No+Image';

  const features = [
    {
      key: 'transmission',
      value: camper.transmission,
      icon: 'icon-automatic',
      label: camper.transmission,
    },
    {
      key: 'engine',
      value: camper.engine,
      icon: 'icon-petrol',
      label: camper.engine,
    },
    {
      key: 'kitchen',
      value: camper.kitchen,
      icon: 'icon-kitchen',
      label: 'Kitchen',
    },
    {
      key: 'AC',
      value: camper.AC,
      icon: 'icon-ac',
      label: 'AC',
    },
  ].filter((f) => f.value);

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={mainImage}
          alt={camper.name}
          fill
          sizes="(max-width: 768px) 100vw, 290px"
          className={styles.image}
        />
      </div>

      <div className={styles.content}>
        <div className={styles.header}>
          <div className={styles.titleRow}>
            <h2 className={styles.title}>{camper.name}</h2>
            <div className={styles.priceGroup}>
              <span className={styles.price}>{formatPrice(camper.price)}</span>
              <button
                type="button"
                className={styles.favoriteBtn}
                onClick={() => toggleFavorite(camper.id)}
                aria-label={
                  favorite ? 'Remove from favorites' : 'Add to favorites'
                }
              >
                <Icon
                  name={favorite ? 'icon-heart-filled' : 'icon-heart'}
                  width={26}
                  height={24}
                />
              </button>
            </div>
          </div>

          <div className={styles.meta}>
            <div className={styles.rating}>
              <span className={styles.ratingText}>
                <Icon
                  name="icon-star"
                  width={16}
                  height={16}
                />
                {camper.rating}({camper.reviews?.length || 0} Reviews)
              </span>
            </div>
            <div className={styles.location}>
              <Icon
                name="icon-location"
                width={16}
                height={16}
              />
              <span>{camper.location}</span>
            </div>
          </div>
        </div>

        <p className={styles.description}>{camper.description}</p>

        <div className={styles.features}>
          {features.slice(0, 4).map((feature) => (
            <div
              key={feature.key}
              className={styles.feature}
            >
              <Icon
                name={feature.icon}
                width={20}
                height={20}
              />
              <span>{feature.label}</span>
            </div>
          ))}
        </div>

        <Link
          href={`/catalog/${camper.id}`}
          className={`${btnStyles.button} ${btnStyles.primary} ${styles.linkButton}`}
        >
          Show more
        </Link>
      </div>
    </article>
  );
};

export default CamperCard;
