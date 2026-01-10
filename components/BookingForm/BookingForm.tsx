/* components/BookingForm/BookingForm.tsx */
'use client';

import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import toast from 'react-hot-toast';
import Button from '../Button/Button';
import styles from './BookingForm.module.css';

interface BookingFormData {
  name: string;
  email: string;
  bookingDate: string;
  comment: string;
}

const schema = yup.object().shape({
  name: yup
    .string()
    .required('Name is required')
    .min(2, 'Name must be at least 2 characters'),
  email: yup
    .string()
    .required('Email is required')
    .email('Please enter a valid email'),
  bookingDate: yup.string().required('Booking date is required'),
  comment: yup.string().default(''),
});

export const BookingForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: '',
      email: '',
      bookingDate: '',
      comment: '',
    },
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        reset();
        toast.success('Form cleared', {
          duration: 2000,
          position: 'top-center',
        });
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [reset]);

  const onSubmit = async (data: BookingFormData) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      console.log('Booking data:', data);

      toast.success('Booking successful! We will contact you soon.', {
        duration: 4000,
        position: 'top-center',
        style: {
          background: '#4caf50',
          color: '#fff',
        },
      });

      reset();
    } catch (error) {
      toast.error('Booking failed. Please try again.', {
        duration: 4000,
        position: 'top-center',
        style: {
          background: '#e44848',
          color: '#fff',
        },
      });
    }
  };

  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  return (
    <div className={styles.formContainer}>
      <div className={styles.formHeader}>
        <h3 className={styles.formTitle}>Book your campervan now</h3>
        <p className={styles.formSubtitle}>
          Stay connected! We are always ready to help you.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className={styles.form}
      >
        <div className={styles.formGroup}>
          <input
            type="text"
            placeholder="Name*"
            className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
            {...register('name')}
          />
          {errors.name && (
            <span className={styles.errorMessage}>{errors.name.message}</span>
          )}
        </div>

        <div className={styles.formGroup}>
          <input
            type="email"
            placeholder="Email*"
            className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
            {...register('email')}
          />
          {errors.email && (
            <span className={styles.errorMessage}>{errors.email.message}</span>
          )}
        </div>

        <div className={styles.formGroup}>
          <input
            type="date"
            placeholder="Booking date*"
            min={getTodayDate()}
            className={`${styles.input} ${errors.bookingDate ? styles.inputError : ''}`}
            {...register('bookingDate')}
          />
          {errors.bookingDate && (
            <span className={styles.errorMessage}>
              {errors.bookingDate.message}
            </span>
          )}
        </div>

        <div className={styles.formGroup}>
          <textarea
            placeholder="Comment"
            rows={4}
            className={styles.textarea}
            {...register('comment')}
          />
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Sending...' : 'Send'}
        </Button>
      </form>
    </div>
  );
};

export default BookingForm;
