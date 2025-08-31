import React from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Line, LineChart, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Droplets, Thermometer, CloudRain, FlaskConical, Activity, MapPin, RefreshCw } from 'lucide-react';
import { useSensorData } from '@/hooks/useSensorData';
import { useWeatherData } from '@/hooks/useWeatherData';
import { Button } from '@/components/ui/button';

const Metric = ({ label, value, icon, status }: { label: string; value: string; icon: React.ReactNode; status?: 'ok' | 'warn' | 'alert' }) => (
	<div className="flex items-center justify-between p-6 rounded-xl border border-gray-200 bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md transition-all duration-300">
		<div className="flex items-center gap-4">
			<div className="p-3 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg text-primary">
				{icon}
			</div>
			<div>
				<div className="text-sm font-medium text-gray-600">{label}</div>
				<div className="text-2xl font-bold text-gray-900">{value}</div>
			</div>
		</div>
		{status && (
			<Badge 
				variant={status === 'ok' ? 'default' : status === 'warn' ? 'secondary' : 'destructive'}
				className="text-xs font-medium"
			>
				{status === 'ok' ? 'Optimal' : status === 'warn' ? 'Attention' : 'Alert'}
			</Badge>
		)}
	</div>
);

const FarmerDashboard = () => {
	const { readings, latest, getRecommendations, cropType } = useSensorData({ intervalMs: 3500, cropType: 'Wheat' });
	const { weather: realWeather, location, loading: weatherLoading, error: weatherError, refresh: refreshWeather } = useWeatherData();

	// Use real weather data if available, fallback to sensor data
	const currentWeather = realWeather || {
		temperature: latest?.temperatureC || 0,
		humidity: latest?.humidity || 0,
		description: 'Loading...',
		icon: '⏳',
		rainChance: 0,
		tempHigh: latest?.temperatureC || 0,
		tempLow: latest?.temperatureC || 0,
		location: 'Unknown'
	};

	// Get recommendations using real weather data
	const recommendations = getRecommendations({ rainChance: currentWeather.rainChance });

	return (
		<Layout>
			<div className="min-h-screen bg-gradient-to-br from-mint/20 via-white to-mint/10 py-8">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="mb-8 flex items-center justify-between">
						<div>
							<h1 className="text-4xl font-bold text-gray-900 mb-2">Farmer IoT Dashboard</h1>
							<p className="text-lg text-gray-600">Live field intelligence for smarter decisions.</p>
							{location && (
								<div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
									<MapPin className="h-4 w-4" />
									<span>{currentWeather.location || `${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`}</span>
									{weatherLoading && (
										<span className="text-blue-600 text-xs">(Updating weather...)</span>
									)}
								</div>
							)}
						</div>
						<div className="flex items-center gap-3">
							<Badge className="bg-primary text-white px-4 py-2 text-sm font-medium">
								Crop: {cropType}
							</Badge>
							<Button
								variant="outline"
								size="sm"
								onClick={refreshWeather}
								disabled={weatherLoading}
								className="flex items-center gap-2"
							>
								<RefreshCw className={`h-4 w-4 ${weatherLoading ? 'animate-spin' : ''}`} />
								Refresh Weather
							</Button>
						</div>
					</div>

					{weatherError && (
						<div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
							<div className="flex items-start justify-between">
								<div>
									<p className="text-red-700 text-sm font-medium mb-2">
										Weather data error: {weatherError}
									</p>
									<p className="text-red-600 text-xs">
										Please check your location permissions and try refreshing. If you haven't granted location access, the browser will prompt you.
									</p>
								</div>
								<Button onClick={refreshWeather} variant="outline" size="sm" className="ml-4">
									Try Again
								</Button>
							</div>
						</div>
					)}

					{!location && !weatherLoading && !weatherError && (
						<div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
							<div className="flex items-start justify-between">
								<div>
									<p className="text-blue-700 text-sm font-medium mb-2">
										Location access required
									</p>
									<p className="text-blue-600 text-xs">
										To show accurate weather data for your location, please allow location access when prompted.
									</p>
								</div>
								<Button onClick={refreshWeather} variant="outline" size="sm" className="ml-4">
									Enable Location
								</Button>
							</div>
						</div>
					)}

					<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
						<Metric
							label="Soil pH"
							value={latest ? latest.soilPh.toFixed(1) : '--'}
							icon={<FlaskConical className="h-6 w-6" />}
							status={latest ? (latest.soilPh >= 6 && latest.soilPh <= 7.5 ? 'ok' : latest.soilPh >= 5.5 && latest.soilPh <= 8 ? 'warn' : 'alert') : undefined}
						/>
						<Metric
							label="Soil Moisture"
							value={latest ? `${latest.soilMoisture.toFixed(0)}%` : '--'}
							icon={<Droplets className="h-6 w-6" />}
							status={latest ? (latest.soilMoisture >= 35 && latest.soilMoisture <= 70 ? 'ok' : latest.soilMoisture >= 25 && latest.soilMoisture <= 80 ? 'warn' : 'alert') : undefined}
						/>
						<Metric
							label="Temperature"
							value={weatherLoading ? 'Loading...' : `${currentWeather.temperature.toFixed(1)}°C`}
							icon={<Thermometer className="h-6 w-6" />}
						/>
						<Metric
							label="Humidity"
							value={weatherLoading ? 'Loading...' : `${currentWeather.humidity.toFixed(0)}%`}
							icon={<CloudRain className="h-6 w-6" />}
						/>
					</div>

					<div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
						<Card className="xl:col-span-2 border-0 shadow-lg bg-white/90 backdrop-blur-sm">
							<CardHeader className="pb-4">
								<CardTitle className="flex items-center gap-3 text-xl">
									<div className="p-2 bg-primary/10 rounded-lg">
										<Activity className="h-5 w-5 text-primary" />
									</div>
									Soil Moisture (last hour)
								</CardTitle>
								<CardDescription className="text-gray-600">
									Live trend of moisture levels to guide irrigation.
								</CardDescription>
							</CardHeader>
							<CardContent>
								<ChartContainer config={{ moisture: { label: 'Moisture', color: 'hsl(var(--primary))' } }} className="w-full h-[300px]">
									<LineChart data={readings} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
										<CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
										<XAxis dataKey="timestamp" tickFormatter={(v) => new Date(v).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} tick={{ fontSize: 12, fill: '#666' }} />
										<YAxis unit="%" tick={{ fontSize: 12, fill: '#666' }} domain={[0, 100]} />
										<ChartTooltip content={<ChartTooltipContent nameKey="moisture" />} />
										<Line type="monotone" dataKey="soilMoisture" stroke="var(--color-moisture)" dot={false} strokeWidth={3} />
									</LineChart>
								</ChartContainer>
							</CardContent>
						</Card>

						<Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
							<CardHeader className="pb-4">
								<CardTitle className="flex items-center gap-3 text-xl">
									<div className="p-2 bg-blue-100 rounded-lg">
										<CloudRain className="h-5 w-5 text-blue-600" />
									</div>
									Live Weather
								</CardTitle>
								<CardDescription className="text-gray-600">
									Real-time weather from your location
									{realWeather && (
										<span className="block text-xs text-gray-500 mt-1">
											Last updated: {new Date().toLocaleTimeString()}
										</span>
									)}
								</CardDescription>
							</CardHeader>
							<CardContent>
								{weatherLoading ? (
									<div className="flex items-center justify-center h-32">
										<RefreshCw className="h-8 w-8 animate-spin text-blue-600" />
									</div>
								) : realWeather ? (
									<>
										<div className="flex items-center gap-4 mb-4">
											<div className="text-5xl" aria-hidden>{currentWeather.icon}</div>
											<div>
												<div className="text-lg font-semibold text-gray-900">{currentWeather.description}</div>
												<div className="text-gray-600">Chance of rain: {(currentWeather.rainChance * 100).toFixed(0)}%</div>
												<div className="text-gray-600">{currentWeather.tempLow.toFixed(0)}°C / {currentWeather.tempHigh.toFixed(0)}°C</div>
											</div>
										</div>
										<Separator className="my-4" />
										<div className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
											{recommendations?.irrigationNote}
										</div>
										{location && (
											<div className="mt-3 text-xs text-gray-500">
												Coordinates: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
											</div>
										)}
									</>
								) : (
									<div className="text-center text-gray-500 py-8">
										<p>Weather data unavailable</p>
										<Button onClick={refreshWeather} variant="outline" size="sm" className="mt-2">
											Try Again
										</Button>
									</div>
								)}
							</CardContent>
						</Card>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
						<Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
							<CardHeader className="pb-4">
								<CardTitle className="flex items-center gap-3 text-xl">
									<div className="p-2 bg-green-100 rounded-lg">
										<FlaskConical className="h-5 w-5 text-green-600" />
									</div>
									Fertilizer Recommendation
								</CardTitle>
								<CardDescription className="text-gray-600">
									Based on soil pH and crop type
								</CardDescription>
							</CardHeader>
							<CardContent>
								<p className="text-gray-800 leading-relaxed">{recommendations?.fertilizerNote}</p>
							</CardContent>
						</Card>
						<Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
							<CardHeader className="pb-4">
								<CardTitle className="flex items-center gap-3 text-xl">
									<div className="p-2 bg-orange-100 rounded-lg">
										<Activity className="h-5 w-5 text-orange-600" />
									</div>
									Crop Health
								</CardTitle>
								<CardDescription className="text-gray-600">
									Balance and risk detection
								</CardDescription>
							</CardHeader>
							<CardContent>
								<p className="text-gray-800 leading-relaxed">{recommendations?.cropHealthAlert || 'All good. No alerts.'}</p>
							</CardContent>
						</Card>
					</div>

					<Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
						<CardHeader className="pb-4">
							<CardTitle className="flex items-center gap-3 text-xl">
								<div className="p-2 bg-purple-100 rounded-lg">
									<Activity className="h-5 w-5 text-purple-600" />
								</div>
								Sustainability & Gamification
							</CardTitle>
							<CardDescription className="text-gray-600">
								Motivation to save resources
							</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
								<div className="p-6 rounded-xl border border-gray-200 bg-gradient-to-br from-blue-50 to-blue-100">
									<div className="text-sm font-medium text-blue-700 mb-2">Water saved this week</div>
									<div className="text-3xl font-bold text-blue-900">{Math.max(0, 25 - Math.round((latest?.soilMoisture || 50) / 5))} L</div>
								</div>
								<div className="p-6 rounded-xl border border-gray-200 bg-gradient-to-br from-green-50 to-green-100">
									<div className="text-sm font-medium text-green-700 mb-2">Soil health score</div>
									<div className="text-3xl font-bold text-green-900">{latest ? Math.round(100 - Math.abs(6.8 - latest.soilPh) * 10) : 80}/100</div>
								</div>
								<div className="p-6 rounded-xl border border-gray-200 bg-gradient-to-br from-purple-50 to-purple-100">
									<div className="text-sm font-medium text-purple-700 mb-2">Smart irrigation</div>
									<div className="text-3xl font-bold text-purple-900">{(currentWeather.rainChance > 0.5 ? 'Enabled' : 'Standby')}</div>
								</div>
							</div>
						</CardContent>
					</Card>
				</div>
			</div>
		</Layout>
	);
};

export default FarmerDashboard; 