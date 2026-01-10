// app/catalog/[id]/page.tsx

'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { campersAPI } from '@/services/api';
import { Camper } from '@/types/camper';
import { formatPrice } from '@/utils/formatPrice';
import { useFavoritesStore } from '@/store/useFavoritesStore';
import Icon from '@/components/Icon/Icon';
import CamperGallery from '@/components/CamperGallery/CamperGallery';
import Features from '@/components/Features/Features';
import Reviews from '@/components/Reviews/Reviews';
import BookingForm from '@/components/BookingForm/BookingForm';
import Loader from '@/components/Loader/Loader';
import styles from './camper.module.css';

export default function CamperDetailsPage() {
  const params = useParams();
  const id = params.id as string;

  const [camper, setCamper] = useState<Camper | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'features' | 'reviews'>(
    'features'
  );
  const { toggleFavorite, isFavorite } = useFavoritesStore();

  useEffect(() => {
    const fetchCamper = async () => {
      try {
        setIsLoading(true);
        const data = await campersAPI.getCamperById(id);
        setCamper(data);
      } catch (error) {
        console.error('Failed to fetch camper:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCamper();
  }, [id]);

  if (isLoading) {
    return <Loader />;
  }

  if (!camper) {
    return (
      <div className={styles.error}>
        <h2>Camper not found</h2>
      </div>
    );
  }

  const favorite = isFavorite(camper.id);
  const reviewsCount = camper.reviews?.length || 0;

  return (
    <div className={styles.details}>
      <div className={styles.container}>
        {/* БЛОК 1: Header */}
        <div className={styles.header}>
          <div className={styles.titleRow}>
            <h1 className={styles.title}>{camper.name}</h1>
            <button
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

          <div className={styles.meta}>
            <div className={styles.rating}>
              <Icon
                name="icon-star-filled"
                width={16}
                height={16}
              />
              <span className={styles.ratingText}>
                {camper.rating} ({reviewsCount} Reviews)
              </span>
            </div>
            <div className={styles.location}>
              <Icon
                name="icon-map"
                width={16}
                height={16}
              />
              <span>{camper.location}</span>
            </div>
          </div>

          <p className={styles.price}>{formatPrice(camper.price)}</p>
        </div>

        {/* БЛОК 2: Gallery */}
        <CamperGallery
          gallery={camper.gallery}
          name={camper.name}
        />

        {/* БЛОК 3: Description */}
        <p className={styles.description}>{camper.description}</p>

        {/* БЛОК 4: Tabs */}
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${activeTab === 'features' ? styles.tabActive : ''}`}
            onClick={() => setActiveTab('features')}
          >
            Features
          </button>
          <button
            className={`${styles.tab} ${activeTab === 'reviews' ? styles.tabActive : ''}`}
            onClick={() => setActiveTab('reviews')}
          >
            Reviews
          </button>
        </div>

        {/* БЛОК 5 і 6: Незалежні колонки з вирівнюванням по верху */}
        <div className={styles.contentGrid}>
          <div className={styles.leftColumn}>
            {activeTab === 'features' ? (
              <Features camper={camper} />
            ) : (
              <Reviews reviews={camper.reviews} />
            )}
          </div>

          <div className={styles.rightColumn}>
            <BookingForm />
          </div>
        </div>
      </div>
    </div>
  );
}
