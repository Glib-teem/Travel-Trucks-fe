// utils/formatPrice.ts

// Перевірка на undefined/null
export const formatPrice = (price: number | undefined | null): string => {
  if (price === undefined || price === null || isNaN(price)) {
    return '€0.00';
  }
  return `€${price.toFixed(2)}`;
};
