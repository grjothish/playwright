export function parsePrice(price: string): number {
  return Number(price.replace(/[^0-9.]/g, ""));
}

export function sumMapValues(priceMap: Map<string, string>): number {
  let accessoryTotal = 0;
  for (const value of priceMap.values()) {
    accessoryTotal += parsePrice(value);
  }
  return accessoryTotal;
}
