export const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);

export const clampNumber = (value, min, max) => Math.min(Math.max(value, min), max);

export const classNames = (...args) => args.filter(Boolean).join(' ');
