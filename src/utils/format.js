export const money = (value) =>
  new Intl.NumberFormat("uz-UZ").format(Number(value) || 0) + " so‘m";
