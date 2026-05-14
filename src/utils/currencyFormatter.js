export const formatCurrency = (number) => {
  return new Intl.NumberFormat("id-ID").format(number);
};

export const formatText = (text) => {
  return text
    .toLowerCase()
    .replaceAll("_", " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

export const formatCode = (text) => {
  return text.replaceAll("_", " ");
};