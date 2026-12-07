// components/TopBar.tsx
'use client';

import { useState, useEffect } from 'react';
import { MapPin, Phone, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

// Define API response interface for TypeScript
interface NominatimResponse {
  address?: {
    city?: string;
    town?: string;
    state?: string;
  };
}

export default function TopBar() {
  const { isKhmer } = useLanguage();
  const [location, setLocation] = useState<string>(
    isKhmer ? 'កំពុងស្វែងរកទីតាំង...' : 'Location Loading...'
  );

  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position: GeolocationPosition) => {
          const { latitude, longitude } = position.coords;
          try {
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
            );
            const data: NominatimResponse = await res.json();
            const detectedCity =
              data.address?.city ||
              data.address?.town ||
              data.address?.state ||
              (isKhmer ? 'ភ្នំពេញ' : 'Phnom Penh');
            setLocation(detectedCity);
          } catch {
            setLocation(isKhmer ? 'ភ្នំពេញ, កម្ពុជា' : 'Phnom Penh, Cambodia');
          }
        },
        () => setLocation(isKhmer ? 'ភ្នំពេញ, កម្ពុជា' : 'Phnom Penh, Cambodia')
      );
    } else {
      setLocation(isKhmer ? 'ភ្នំពេញ, កម្ពុជា' : 'Phnom Penh, Cambodia');
    }
  }, [isKhmer]);

  return (
    <header className="w-full bg-emerald-600 text-white shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex justify-between items-center text-xs sm:text-sm">
        {/* Location Display */}
        <div className="flex items-center space-x-2 font-medium">
          <span className="flex items-center gap-1.5 text-emerald-100">
            <MapPin size={14} className="text-amber-300 shrink-0" />
            <span>{location}</span>
          </span>
        </div>

        {/* Right: Hotline & Free Delivery Info (Language switch is on Navbar) */}
        <div className="flex items-center space-x-2.5 sm:space-x-3 text-xs">
          <span className="hidden sm:inline-flex items-center gap-1 text-emerald-100 font-medium">
            <Sparkles size={13} className="text-amber-300" />
            <span>
              {isKhmer ? 'ដឹកជញ្ជូនរហ័សឥតគិតថ្លៃលើសពី $25' : 'Free Express Delivery over $25'}
            </span>
          </span>
          <span className="flex items-center gap-1 text-white font-bold bg-emerald-700/60 px-2.5 py-1 rounded-md border border-emerald-500/50">
            <Phone size={12} className="text-amber-300" />
            <span>+855 12 345 678</span>
          </span>
        </div>
      </div>
    </header>
  );
}
