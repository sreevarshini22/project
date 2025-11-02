import { useState } from 'react';
import { toast } from '@/hooks/use-toast';

interface LocationData {
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: number;
}

export const useLocation = () => {
  const [location, setLocation] = useState<LocationData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const getCurrentLocation = (): Promise<LocationData> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        toast({
          title: "Location Not Supported",
          description: "Your browser doesn't support geolocation.",
          variant: "destructive",
        });
        reject(new Error("Geolocation not supported"));
        return;
      }

      setIsLoading(true);

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const locationData: LocationData = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: position.timestamp,
          };
          setLocation(locationData);
          setIsLoading(false);
          resolve(locationData);
        },
        (error) => {
          setIsLoading(false);
          toast({
            title: "Location Error",
            description: error.message,
            variant: "destructive",
          });
          reject(error);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        }
      );
    });
  };

  const getLocationUrl = (loc: LocationData) => {
    return `https://www.google.com/maps?q=${loc.latitude},${loc.longitude}`;
  };

  return {
    location,
    isLoading,
    getCurrentLocation,
    getLocationUrl,
  };
};
