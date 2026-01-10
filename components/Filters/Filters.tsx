// components/Filters/Filters.tsx
'use client';

import React, { useState } from 'react';
import { useCampersStore } from '@/store/useCampersStore';
import { Filters as FiltersType } from '@/types/camper';
import Icon from '../Icon/Icon';
import Button from '../Button/Button';
import styles from './Filters.module.css';

export const Filters: React.FC = () => {
  const { setFilters, fetchCampers, resetFilters } = useCampersStore();

  const [location, setLocation] = useState('');
  const [selectedForm, setSelectedForm] = useState('');
  const [equipment, setEquipment] = useState({
    AC: false,
    automatic: false,
    kitchen: false,
    TV: false,
    bathroom: false,
  });
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const equipmentOptions = [
    { key: 'AC', label: 'AC', icon: 'icon-ac' },
    { key: 'automatic', label: 'Automatic', icon: 'icon-automatic' },
    { key: 'kitchen', label: 'Kitchen', icon: 'icon-kitchen' },
    { key: 'TV', label: 'TV', icon: 'icon-tv' },
    { key: 'bathroom', label: 'Bathroom', icon: 'icon-bathroom' },
  ] as const;

  const typeOptions = [
    { key: 'panelTruck', label: 'Van', icon: 'icon-van' },
    {
      key: 'fullyIntegrated',
      label: 'Fully Integrated',
      icon: 'icon-fully-integrated',
    },
    { key: 'alcove', label: 'Alcove', icon: 'icon-alcove' },
  ] as const;

  const handleEquipmentToggle = (key: keyof typeof equipment) => {
    setEquipment((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleFormSelect = (form: string) => {
    setSelectedForm((prev) => (prev === form ? '' : form));
  };

  const hasActiveFilters =
    location.trim() !== '' ||
    selectedForm !== '' ||
    Object.values(equipment).some(Boolean);

  const handleSearch = () => {
    const filters: Partial<FiltersType> = {};

    if (location.trim()) filters.location = location.trim();
    if (selectedForm) filters.form = selectedForm as FiltersType['form'];
    if (equipment.AC) filters.AC = true;
    if (equipment.kitchen) filters.kitchen = true;
    if (equipment.TV) filters.TV = true;
    if (equipment.bathroom) filters.bathroom = true;
    if (equipment.automatic) filters.transmission = 'automatic';

    setFilters(filters);
    fetchCampers(true);
    setShowResetConfirm(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleSearch();
  };

  const handleResetFilters = () => {
    setLocation('');
    setSelectedForm('');
    setEquipment({
      AC: false,
      automatic: false,
      kitchen: false,
      TV: false,
      bathroom: false,
    });

    resetFilters();
    fetchCampers(true);
    setShowResetConfirm(false);
  };

  return (
    <form
      className={styles.filters}
      onSubmit={handleSubmit}
    >
      <div className={styles.section}>
        <label className={styles.label}>Location</label>
        <div className={styles.inputWrapper}>
          <Icon
            name="icon-location"
            width={20}
            height={20}
            className={styles.inputIcon}
          />
          <input
            type="text"
            className={styles.input}
            placeholder="Kyiv, Ukraine"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.filtersHeader}>
          <h3
            className={`${styles.sectionTitle} ${
              hasActiveFilters ? styles.sectionTitleActive : ''
            }`}
            onClick={() => hasActiveFilters && setShowResetConfirm(true)}
          >
            Filters
          </h3>

          {showResetConfirm && (
            <div className={styles.confirmMessage}>
              <span className={styles.confirmText}>Reset all?</span>
              <div className={styles.confirmButtons}>
                <button
                  type="button"
                  className={styles.confirmBtn}
                  onClick={handleResetFilters}
                >
                  Yes
                </button>
                <button
                  type="button"
                  className={styles.cancelBtn}
                  onClick={() => setShowResetConfirm(false)}
                >
                  No
                </button>
              </div>
            </div>
          )}
        </div>

        <div className={styles.subsection}>
          <h4 className={styles.subsectionTitle}>Vehicle equipment</h4>
          <div className={styles.divider} />

          <div className={styles.equipmentGrid}>
            {equipmentOptions.map((opt) => (
              <button
                key={opt.key}
                type="button"
                className={`${styles.equipmentBtn} ${
                  equipment[opt.key] ? styles.equipmentBtnActive : ''
                }`}
                onClick={() => handleEquipmentToggle(opt.key)}
              >
                <Icon
                  name={opt.icon}
                  width={32}
                  height={32}
                />
                <span>{opt.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className={styles.subsection}>
          <h4 className={styles.subsectionTitle}>Vehicle type</h4>
          <div className={styles.divider} />

          <div className={styles.typeGrid}>
            {typeOptions.map((opt) => (
              <button
                key={opt.key}
                type="button"
                className={`${styles.typeBtn} ${
                  selectedForm === opt.key ? styles.typeBtnActive : ''
                }`}
                onClick={() => handleFormSelect(opt.key)}
              >
                <Icon
                  name={opt.icon}
                  width={32}
                  height={32}
                />
                <span>{opt.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <Button type="submit">Search</Button>
    </form>
  );
};

export default Filters;
