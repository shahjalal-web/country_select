const BASE_URL = "https://api-dev.autoby24.ch/api/core";

export const fetchCountries = async () => {
  const res = await fetch(`${BASE_URL}/country?limit=all`);
  const data = await res.json();
  return data.results || []; // API theke 'results' array nichi
};

export const fetchStates = async (countryName: string) => {
  const res = await fetch(`${BASE_URL}/state?country=${countryName}&limit=all`);
  const data = await res.json();
  return data.results || [];
};

export const fetchCities = async (stateName: string) => {
  const res = await fetch(`${BASE_URL}/city?state=${stateName}&limit=all`);
  const data = await res.json();
  return data.results || [];
};