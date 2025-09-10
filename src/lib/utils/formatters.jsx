export const formatCurrency = (amount, locale = "vi-VN", currency = "VND") => {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 0,
  }).format(amount);
};

export const formatNumber = (number, locale = "vi-VN") => {
  return number.toLocaleString(locale);
};
