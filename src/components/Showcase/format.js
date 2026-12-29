export const peso = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 0,
});

export const count = new Intl.NumberFormat("en-PH");

export const prefersStill = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
