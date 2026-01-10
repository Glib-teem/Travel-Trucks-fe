// app/catalog/page.tsx
'use client';

import { useEffect } from 'react';
import { useCampersStore } from '@/store/useCampersStore';
import CamperCard from '@/components/CamperCard/CamperCard';
import Filters from '@/components/Filters/Filters';
import Loader from '@/components/Loader/Loader';
import Button from '@/components/Button/Button';
import styles from './catalog.module.css';

export default function CatalogPage() {
  const { campers, total, isLoading, fetchCampers, loadMore } =
    useCampersStore();

  useEffect(() => {
    if (campers.length === 0) {
      fetchCampers(true);
    }
  }, []);

  const hasMore = campers.length < total;

  return (
    <div className={styles.catalog}>
      <div className={styles.container}>
        <Filters />

        <div className={styles.content}>
          {isLoading && campers.length === 0 ? (
            <Loader />
          ) : (
            <>
              {campers.length === 0 ? (
                <div className={styles.noResults}>
                  <p>No campers found. Try adjusting your filters.</p>
                </div>
              ) : (
                <div className={styles.list}>
                  {campers.map((camper) => (
                    <CamperCard
                      key={camper.id}
                      camper={camper}
                    />
                  ))}
                </div>
              )}

              {hasMore && !isLoading && (
                <div className={styles.loadMoreWrapper}>
                  <Button
                    onClick={loadMore}
                    variant="secondary"
                  >
                    Load more
                  </Button>
                </div>
              )}

              {isLoading && campers.length > 0 && <Loader />}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
