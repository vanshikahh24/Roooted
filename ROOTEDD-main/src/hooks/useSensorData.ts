import { useEffect, useMemo, useRef, useState } from 'react';

export type SensorReading = {
	timestamp: number;
	soilPh: number; // 0-14
	soilMoisture: number; // percentage 0-100
	temperatureC: number; // °C
	humidity: number; // %
};

export type Recommendations = {
	fertilizerNote: string;
	irrigationNote: string;
	cropHealthAlert?: string;
};

function clamp(value: number, min: number, max: number) {
	return Math.min(Math.max(value, min), max);
}

export function useSensorData(options?: { seed?: number; intervalMs?: number; cropType?: string }) {
	const { seed = 42, intervalMs = 3000, cropType = 'Wheat' } = options || {};
	const [readings, setReadings] = useState<SensorReading[]>([]);
	const timerRef = useRef<number | null>(null);

	// Simple seeded PRNG
	const rng = useMemo(() => {
		let s = seed >>> 0;
		return () => {
			s = (1664525 * s + 1013904223) >>> 0;
			return s / 0xffffffff;
		};
	}, [seed]);

	useEffect(() => {
		// Initialize with 30 data points (last 90 minutes if 3s -> pretend minutes)
		const initial: SensorReading[] = Array.from({ length: 30 }).map((_, i) => {
			const basePh = 6.5 + (rng() - 0.5) * 0.6;
			const baseMoisture = 55 + (rng() - 0.5) * 20;
			const baseTemp = 26 + (rng() - 0.5) * 8;
			const baseHumidity = 60 + (rng() - 0.5) * 25;
			return {
				timestamp: Date.now() - (30 - i) * 60_000,
				soilPh: clamp(basePh, 4.5, 8.5),
				soilMoisture: clamp(baseMoisture, 10, 95),
				temperatureC: clamp(baseTemp, 5, 45),
				humidity: clamp(baseHumidity, 15, 95),
			};
		});
		setReadings(initial);

		if (timerRef.current) window.clearInterval(timerRef.current);
		// Simulate live updates
		timerRef.current = window.setInterval(() => {
			setReadings(prev => {
				const last = prev[prev.length - 1] || initial[initial.length - 1];
				const next: SensorReading = {
					timestamp: Date.now(),
					soilPh: clamp(last.soilPh + (rng() - 0.5) * 0.1, 4.5, 8.5),
					soilMoisture: clamp(last.soilMoisture + (rng() - 0.5) * 3, 10, 95),
					temperatureC: clamp(last.temperatureC + (rng() - 0.5) * 0.8, 5, 45),
					humidity: clamp(last.humidity + (rng() - 0.5) * 2, 15, 95),
				};
				const arr = [...prev.slice(-59), next];
				return arr;
			});
		}, intervalMs) as unknown as number;

		return () => {
			if (timerRef.current) window.clearInterval(timerRef.current);
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [intervalMs]);

	const latest = readings[readings.length - 1];

	// Generate recommendations based on sensor data and optional weather data
	const getRecommendations = (weatherData?: { rainChance: number }): Recommendations | null => {
		if (!latest) return null;

		// Fertilizer recommendation (very simple rules)
		let fertilizerNote = 'Soil nutrients balanced.';
		if (latest.soilPh < 6.0) {
			fertilizerNote = 'Soil acidic: consider applying agricultural lime (CaCO3).';
		} else if (latest.soilPh > 7.5) {
			fertilizerNote = 'Soil alkaline: consider gypsum or acidifying fertilizers.';
		}

		// Irrigation judgement uses moisture and weather forecast
		const willRain = weatherData?.rainChance ? weatherData.rainChance >= 0.5 : false;
		let irrigationNote = 'Moisture adequate.';
		if (latest.soilMoisture < 35 && !willRain) {
			irrigationNote = 'Irrigate today: soil too dry and no rain expected.';
		} else if (latest.soilMoisture < 35 && willRain) {
			irrigationNote = 'Hold irrigation: rain likely.';
		} else if (latest.soilMoisture > 70) {
			irrigationNote = 'Too wet: avoid irrigation to prevent root rot.';
		}

		let cropHealthAlert: string | undefined;
		if (latest.soilPh < 5.5 || latest.soilPh > 8.0) {
			cropHealthAlert = 'Risk of low yield due to pH imbalance.';
		}

		return { fertilizerNote, irrigationNote, cropHealthAlert };
	};

	return { 
		readings, 
		latest, 
		getRecommendations,
		cropType 
	};
} 