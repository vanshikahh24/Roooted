import React from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, TrendingUp, Leaf, Users } from 'lucide-react';

const Transparency = () => {
	return (
		<Layout>
			<div className="min-h-screen bg-gradient-to-br from-mint/20 via-white to-mint/10 py-8">
				<div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="mb-8 text-center">
						<div className="flex justify-center mb-4">
							<div className="p-3 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl">
								<Shield className="h-8 w-8 text-primary" />
							</div>
						</div>
						<h1 className="text-4xl font-bold text-gray-900 mb-2">Farm Transparency</h1>
						<p className="text-lg text-gray-600 max-w-2xl mx-auto">
							Trust where your food comes from. See how farms use smart, sustainable practices powered by IoT technology.
						</p>
					</div>

					<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
						<Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
							<CardHeader className="pb-4">
								<CardTitle className="flex items-center gap-3 text-xl">
									<div className="p-2 bg-green-100 rounded-lg">
										<Leaf className="h-5 w-5 text-green-600" />
									</div>
									Verified Badges
								</CardTitle>
								<CardDescription className="text-gray-600">
									IoT-powered verification of sustainable farming practices
								</CardDescription>
							</CardHeader>
							<CardContent className="space-y-4">
								<div className="flex flex-wrap gap-3">
									<Badge className="bg-green-100 text-green-800 border-green-200 px-4 py-2 text-sm font-medium">
										<Shield className="h-4 w-4 mr-2" />
										Smart Irrigation Used
									</Badge>
									<Badge className="bg-blue-100 text-blue-800 border-blue-200 px-4 py-2 text-sm font-medium">
										<Leaf className="h-4 w-4 mr-2" />
										Soil Health Verified
									</Badge>
									<Badge className="bg-purple-100 text-purple-800 border-purple-200 px-4 py-2 text-sm font-medium">
										<TrendingUp className="h-4 w-4 mr-2" />
										Weather-Aware Farming
									</Badge>
									<Badge className="bg-orange-100 text-orange-800 border-orange-200 px-4 py-2 text-sm font-medium">
										<Users className="h-4 w-4 mr-2" />
										Direct Farm-to-Consumer
									</Badge>
								</div>
								<div className="bg-gray-50 p-4 rounded-lg">
									<p className="text-sm text-gray-700 leading-relaxed">
										 Badges are awarded based on real field data from partner farms using Rooted IoT devices. 
										Each badge represents verified sustainable practices and smart farming techniques.
									</p>
								</div>
							</CardContent>
						</Card>

						<Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
							<CardHeader className="pb-4">
								<CardTitle className="flex items-center gap-3 text-xl">
									<div className="p-2 bg-blue-100 rounded-lg">
										<TrendingUp className="h-5 w-5 text-blue-600" />
									</div>
									Sustainability Tracker
								</CardTitle>
								<CardDescription className="text-gray-600">
									Real-time impact metrics from verified farms
								</CardDescription>
							</CardHeader>
							<CardContent>
								<div className="space-y-4">
									<div className="p-4 rounded-xl border border-gray-200 bg-gradient-to-br from-green-50 to-green-100">
										<div className="flex items-center justify-between">
											<div className="flex items-center gap-3">
												<div className="p-2 bg-green-200 rounded-lg">
													<Leaf className="h-4 w-4 text-green-700" />
												</div>
												<span className="text-sm font-medium text-green-700">Water saved this month</span>
											</div>
											<span className="text-2xl font-bold text-green-900">30%</span>
										</div>
									</div>
									
									<div className="p-4 rounded-xl border border-gray-200 bg-gradient-to-br from-blue-50 to-blue-100">
										<div className="flex items-center justify-between">
											<div className="flex items-center gap-3">
												<div className="p-2 bg-blue-200 rounded-lg">
													<TrendingUp className="h-4 w-4 text-blue-700" />
												</div>
												<span className="text-sm font-medium text-blue-700">Energy-efficient irrigation cycles</span>
											</div>
											<span className="text-2xl font-bold text-blue-900">12</span>
										</div>
									</div>
									
									<div className="p-4 rounded-xl border border-gray-200 bg-gradient-to-br from-purple-50 to-purple-100">
										<div className="flex items-center justify-between">
											<div className="flex items-center gap-3">
												<div className="p-2 bg-purple-200 rounded-lg">
													<Shield className="h-4 w-4 text-purple-700" />
												</div>
												<span className="text-sm font-medium text-purple-700">Soil health score</span>
											</div>
											<span className="text-2xl font-bold text-purple-900">82/100</span>
										</div>
									</div>
								</div>
								
								<div className="mt-4 bg-gray-50 p-3 rounded-lg">
									<p className="text-xs text-gray-600">
										Data updated weekly. Coming soon: per-product provenance and live field snapshots.
									</p>
								</div>
							</CardContent>
						</Card>
					</div>

					<div className="mt-8">
						<Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
							<CardHeader className="pb-4">
								<CardTitle className="flex items-center gap-3 text-xl">
									<div className="p-2 bg-orange-100 rounded-lg">
										<Users className="h-5 w-5 text-orange-600" />
									</div>
									How It Works
								</CardTitle>
								<CardDescription className="text-gray-600">
									Understanding our transparency system
								</CardDescription>
							</CardHeader>
							<CardContent>
								<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
									<div className="text-center p-4">
										<div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
											<span className="text-primary font-bold text-lg">1</span>
										</div>
										<h3 className="font-semibold text-gray-900 mb-2">IoT Monitoring</h3>
										<p className="text-sm text-gray-600">
											 Farms use Rooted sensors to monitor soil, weather, and irrigation in real-time.
										</p>
									</div>
									<div className="text-center p-4">
										<div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
											<span className="text-primary font-bold text-lg">2</span>
										</div>
										<h3 className="font-semibold text-gray-900 mb-2">Data Verification</h3>
										<p className="text-sm text-gray-600">
											Our AI analyzes sensor data to verify sustainable practices and award badges.
										</p>
									</div>
									<div className="text-center p-4">
										<div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
											<span className="text-primary font-bold text-lg">3</span>
										</div>
										<h3 className="font-semibold text-gray-900 mb-2">Consumer Trust</h3>
										<p className="text-sm text-gray-600">
											Consumers can see verified badges and sustainability metrics for every product.
										</p>
									</div>
								</div>
							</CardContent>
						</Card>
					</div>
				</div>
			</div>
		</Layout>
	);
};

export default Transparency; 