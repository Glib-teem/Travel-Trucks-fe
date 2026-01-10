// components/Reviews/Reviews.tsx
import React from 'react';
import { Review } from '@/types/camper';
import Icon from '../Icon/Icon';
import styles from './Reviews.module.css';

interface ReviewsProps {
  reviews: Review[];
}

export const Reviews: React.FC<ReviewsProps> = ({ reviews }) => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name={index < rating ? 'icon-star-filled' : 'icon-star'}
        width={16}
        height={16}
      />
    ));
  };

  const getInitial = (name: string) => {
    return name.charAt(0).toUpperCase();
  };

  return (
    <div className={styles.reviews}>
      {reviews.length === 0 ? (
        <p className={styles.noReviews}>No reviews yet</p>
      ) : (
        <ul className={styles.reviewsList}>
          {reviews.map((review, index) => (
            <li
              key={index}
              className={styles.reviewItem}
            >
              <div className={styles.reviewHeader}>
                <div className={styles.avatar}>
                  {getInitial(review.reviewer_name)}
                </div>
                <div className={styles.reviewerInfo}>
                  <h4 className={styles.reviewerName}>
                    {review.reviewer_name}
                  </h4>
                  <div className={styles.rating}>
                    {renderStars(review.reviewer_rating)}
                  </div>
                </div>
              </div>
              <p className={styles.comment}>{review.comment}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Reviews;
