// components/Features/Features.tsx
import React from 'react';
import { Camper } from '@/types/camper';
import Icon from '../Icon/Icon';
import styles from './Features.module.css';

interface FeaturesProps {
  camper: Camper;
}

export const Features: React.FC<FeaturesProps> = ({ camper }) => {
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
    { key: 'AC', value: camper.AC, icon: 'icon-ac', label: 'AC' },
    {
      key: 'bathroom',
      value: camper.bathroom,
      icon: 'icon-bathroom',
      label: 'Bathroom',
    },
    {
      key: 'kitchen',
      value: camper.kitchen,
      icon: 'icon-kitchen',
      label: 'Kitchen',
    },
    { key: 'TV', value: camper.TV, icon: 'icon-tv', label: 'TV' },
    { key: 'radio', value: camper.radio, icon: 'icon-radio', label: 'Radio' },
    {
      key: 'refrigerator',
      value: camper.refrigerator,
      icon: 'icon-refrigerator',
      label: 'Refrigerator',
    },
    {
      key: 'microwave',
      value: camper.microwave,
      icon: 'icon-microwave',
      label: 'Microwave',
    },
    { key: 'gas', value: camper.gas, icon: 'icon-gas', label: 'Gas' },
    { key: 'water', value: camper.water, icon: 'icon-water', label: 'Water' },
  ].filter((f) => f.value);

  const getFormLabel = (form: string) => {
    const forms: Record<string, string> = {
      panelTruck: 'Panel truck',
      fullyIntegrated: 'Fully integrated',
      alcove: 'Alcove',
    };
    return forms[form] || form;
  };

  return (
    <div className={styles.features}>
      <div className={styles.featuresList}>
        {features.map((feature) => (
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

      <div className={styles.details}>
        <h3 className={styles.detailsTitle}>Vehicle details</h3>
        <div className={styles.divider}></div>

        <dl className={styles.detailsList}>
          <div className={styles.detailsItem}>
            <dt className={styles.detailsLabel}>Form</dt>
            <dd className={styles.detailsValue}>{getFormLabel(camper.form)}</dd>
          </div>
          <div className={styles.detailsItem}>
            <dt className={styles.detailsLabel}>Length</dt>
            <dd className={styles.detailsValue}>{camper.length}</dd>
          </div>
          <div className={styles.detailsItem}>
            <dt className={styles.detailsLabel}>Width</dt>
            <dd className={styles.detailsValue}>{camper.width}</dd>
          </div>
          <div className={styles.detailsItem}>
            <dt className={styles.detailsLabel}>Height</dt>
            <dd className={styles.detailsValue}>{camper.height}</dd>
          </div>
          <div className={styles.detailsItem}>
            <dt className={styles.detailsLabel}>Tank</dt>
            <dd className={styles.detailsValue}>{camper.tank}</dd>
          </div>
          <div className={styles.detailsItem}>
            <dt className={styles.detailsLabel}>Consumption</dt>
            <dd className={styles.detailsValue}>{camper.consumption}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
};

export default Features;
