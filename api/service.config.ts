const getRequiredEnv = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
};

export const SERVICES = {
  identity: getRequiredEnv("IDENTITY_SERVICE_BASE_URL"),
  vehicle: getRequiredEnv("VEHICLE_SERVICE_BASE_URL"),
  order: getRequiredEnv("ORDER_SERVICE_BASE_URL"),
};
