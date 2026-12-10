export const shippingRates: Readonly<Record<string, number>> = {
  lahore: 200,
  karachi: 300,
  islamabad: 250,
  rawalpindi: 250,
};

export const defaultShippingRate = 350;
export const shippingMethod = "CITY_WEIGHT_BASED";

const additionalKgRate = 100;
const freeShippingMinimum = 5000;
const freeShippingMaximumWeightKg = 3;

export function calculateShippingCost(
  city: string,
  subtotal: number,
  totalWeightKg: number
) {
  const cityRate =
    shippingRates[city.trim().toLowerCase()] ??
    defaultShippingRate;
  const additionalKg = Math.ceil(
    Math.max(0, totalWeightKg - 1)
  );
  const freeShipping =
    subtotal >= freeShippingMinimum &&
    totalWeightKg <= freeShippingMaximumWeightKg;

  return {
    shippingCost: freeShipping
      ? 0
      : cityRate + additionalKg * additionalKgRate,
    freeShipping,
  };
}
