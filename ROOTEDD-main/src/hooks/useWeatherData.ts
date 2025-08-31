import { useEffect, useState } from 'react';

export interface WeatherData {
  temperature: number;
  humidity: number;
  description: string;
  icon: string;
  rainChance: number;
  tempHigh: number;
  tempLow: number;
  location: string;
}

export interface LocationData {
  latitude: number;
  longitude: number;
  city?: string;
  country?: string;
}

export function useWeatherData() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [location, setLocation] = useState<LocationData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Get user's location
  const getLocation = (): Promise<LocationData> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          resolve({ latitude, longitude });
        },
        (error) => {
          reject(new Error(`Geolocation error: ${error.message}`));
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000 // 5 minutes
        }
      );
    });
  };

  // Get city name from coordinates using reverse geocoding
  const getCityName = async (lat: number, lon: number): Promise<{ city?: string; country?: string }> => {
    try {
      const response = await fetch(
        `https://api.open-meteo.com/v1/geocoding?latitude=${lat}&longitude=${lon}&count=1`
      );
      const data = await response.json();
      
      if (data.results && data.results[0]) {
        const result = data.results[0];
        return {
          city: result.name,
          country: result.country
        };
      }
      return {};
    } catch (error) {
      console.warn('Could not fetch city name:', error);
      return {};
    }
  };

  // Fetch weather data from Open-Meteo API
  const fetchWeather = async (lat: number, lon: number): Promise<WeatherData> => {
    try {
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code&hourly=temperature_2m,relative_humidity_2m,precipitation_probability&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
      );
      
      if (!response.ok) {
        throw new Error(`Weather API error: ${response.status}`);
      }

      const data = await response.json();
      
      // Get current weather
      const current = data.current;
      const hourly = data.hourly;
      const daily = data.daily;

      // Get next 24 hours precipitation probability average
      const next24Hours = hourly.precipitation_probability.slice(0, 24);
      const avgRainChance = next24Hours.reduce((sum: number, val: number) => sum + val, 0) / next24Hours.length;

      // Weather code to description and icon mapping
      const weatherCodeMap: { [key: number]: { description: string; icon: string } } = {
        0: { description: 'Clear sky', icon: '☀️' },
        1: { description: 'Mainly clear', icon: '🌤' },
        2: { description: 'Partly cloudy', icon: '⛅' },
        3: { description: 'Overcast', icon: '☁️' },
        45: { description: 'Foggy', icon: '🌫' },
        48: { description: 'Depositing rime fog', icon: '🌫' },
        51: { description: 'Light drizzle', icon: '🌦' },
        53: { description: 'Moderate drizzle', icon: '🌦' },
        55: { description: 'Dense drizzle', icon: '🌦' },
        61: { description: 'Slight rain', icon: '🌧' },
        63: { description: 'Moderate rain', icon: '🌧' },
        65: { description: 'Heavy rain', icon: '🌧' },
        71: { description: 'Slight snow', icon: '❄️' },
        73: { description: 'Moderate snow', icon: '❄️' },
        75: { description: 'Heavy snow', icon: '❄️' },
        95: { description: 'Thunderstorm', icon: '⛈' },
        96: { description: 'Thunderstorm with hail', icon: '⛈' },
        99: { description: 'Heavy thunderstorm with hail', icon: '⛈' }
      };

      const weatherInfo = weatherCodeMap[current.weather_code] || { description: 'Unknown', icon: '❓' };

      return {
        temperature: current.temperature_2m,
        humidity: current.relative_humidity_2m,
        description: weatherInfo.description,
        icon: weatherInfo.icon,
        rainChance: avgRainChance / 100, // Convert percentage to 0-1 range
        tempHigh: daily.temperature_2m_max[0],
        tempLow: daily.temperature_2m_min[0],
        location: ''
      };
    } catch (error) {
      throw new Error(`Failed to fetch weather: ${error}`);
    }
  };

  useEffect(() => {
    const initializeWeather = async () => {
      try {
        setLoading(true);
        setError(null);

        // Get user location
        const locationData = await getLocation();
        setLocation(locationData);

        // Get city name
        const cityInfo = await getCityName(locationData.latitude, locationData.longitude);
        const fullLocation = [cityInfo.city, cityInfo.country].filter(Boolean).join(', ');

        // Fetch weather data
        const weatherData = await fetchWeather(locationData.latitude, locationData.longitude);
        weatherData.location = fullLocation;
        
        setWeather(weatherData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to get weather data');
        console.error('Weather initialization error:', err);
      } finally {
        setLoading(false);
      }
    };

    initializeWeather();

    // Refresh weather data every 30 minutes
    const interval = setInterval(initializeWeather, 30 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  return {
    weather,
    location,
    loading,
    error,
    refresh: () => {
      setLoading(true);
      setError(null);
      // Re-initialize weather data
      const initializeWeather = async () => {
        try {
          if (location) {
            const cityInfo = await getCityName(location.latitude, location.longitude);
            const fullLocation = [cityInfo.city, cityInfo.country].filter(Boolean).join(', ');
            const weatherData = await fetchWeather(location.latitude, location.longitude);
            weatherData.location = fullLocation;
            setWeather(weatherData);
          }
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Failed to refresh weather data');
        } finally {
          setLoading(false);
        }
      };
      initializeWeather();
    }
  };
}
