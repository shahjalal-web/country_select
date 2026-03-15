"use client";

import { useState, useEffect } from "react";
import { fetchCountries, fetchStates, fetchCities } from "../lib/api";

export default function LocationSelector() {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const [loading, setLoading] = useState({ countries: false, states: false, cities: false });

  // Load initial countries
  useEffect(() => {
    const loadCountries = async () => {
      setLoading(p => ({ ...p, countries: true }));
      try {
        const data = await fetchCountries();
        setCountries(data); // data ekhon direct array
      } catch (e) { console.error("Error loading countries:", e); }
      setLoading(p => ({ ...p, countries: false }));
    };
    loadCountries();
  }, []);

  // Fetch states when country changes
  const handleCountryChange = async (val) => {
    setSelectedCountry(val);
    setSelectedState("");
    setSelectedCity("");
    setStates([]);
    setCities([]);
    
    if (!val) return;
    setLoading(p => ({ ...p, states: true }));
    try {
      const data = await fetchStates(val);
      setStates(data);
    } catch (e) { console.error("Error loading states:", e); }
    setLoading(p => ({ ...p, states: false }));
  };

  // Fetch cities when state changes
  const handleStateChange = async (val) => {
    setSelectedState(val);
    setSelectedCity("");
    setCities([]);

    if (!val) return;
    setLoading(p => ({ ...p, cities: true }));
    try {
      const data = await fetchCities(val);
      setCities(data);
    } catch (e) { console.error("Error loading cities:", e); }
    setLoading(p => ({ ...p, cities: false }));
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-8 bg-white rounded-3xl shadow-[0_20px_50px_rgba(8,112,184,0.1)] border border-gray-100">
      <div className="flex items-center gap-3 mb-8">
        <div className="h-10 w-2 bg-blue-600 rounded-full"></div>
        <h2 className="text-2xl font-extrabold text-gray-800 tracking-tight">Location Finder</h2>
      </div>
      
      <div className="space-y-6">
        {/* Country */}
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Country</label>
          <select 
            className="w-full p-4 bg-gray-50 border-2 border-transparent rounded-xl focus:border-blue-500 focus:bg-white outline-none transition-all appearance-none cursor-pointer shadow-sm text-gray-700 font-medium"
            value={selectedCountry}
            onChange={(e) => handleCountryChange(e.target.value)}
          >
            <option value="">{loading.countries ? "🔄 Fetching..." : "Select Country"}</option>
            {countries.map((c) => (
              <option key={c.uuid} value={c.name}>{c.emoji} {c.name}</option>
            ))}
          </select>
        </div>

        {/* State */}
        <div className={!selectedCountry ? "opacity-40 grayscale pointer-events-none" : ""}>
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">State / Province</label>
          <select 
            className="w-full p-4 bg-gray-50 border-2 border-transparent rounded-xl focus:border-blue-500 focus:bg-white outline-none transition-all appearance-none cursor-pointer shadow-sm text-gray-700 font-medium"
            value={selectedState}
            onChange={(e) => handleStateChange(e.target.value)}
            disabled={!selectedCountry || loading.states}
          >
            <option value="">{loading.states ? "🔄 Loading states..." : "Select State"}</option>
            {states.map((s) => (
              <option key={s.uuid} value={s.name}>{s.name}</option>
            ))}
          </select>
        </div>

        {/* City */}
        <div className={!selectedState ? "opacity-40 grayscale pointer-events-none" : ""}>
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">City</label>
          <select 
            className="w-full p-4 bg-gray-50 border-2 border-transparent rounded-xl focus:border-blue-500 focus:bg-white outline-none transition-all appearance-none cursor-pointer shadow-sm text-gray-700 font-medium"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            disabled={!selectedState || loading.cities}
          >
            <option value="">{loading.cities ? "🔄 Loading cities..." : "Select City"}</option>
            {cities.map((ci) => (
              <option key={ci.uuid} value={ci.name}>{ci.name}</option>
            ))}
          </select>
        </div>
      </div>

      {selectedCity && (
        <div className="mt-8 p-4 bg-blue-50 border border-blue-100 rounded-2xl animate-pulse">
          <p className="text-xs text-blue-500 font-bold uppercase mb-1">Final Selection</p>
          <p className="text-blue-900 font-semibold">{selectedCity}, {selectedState}, {selectedCountry}</p>
        </div>
      )}
    </div>
  );
}