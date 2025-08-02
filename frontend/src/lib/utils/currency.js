// Utility functions
export const formatCurrency = (value) => {
  const number = parseFloat(value.replace(/[^\d]/g, ''));
  if (isNaN(number)) return '';
  return new Intl.NumberFormat('en-NP', {
    style: 'currency',
    currency: 'NPR',
    minimumFractionDigits: 0
  }).format(number);
};

export const handleCurrencyInput = (value) => {
  return value.replace(/[^\d]/g, '');
};