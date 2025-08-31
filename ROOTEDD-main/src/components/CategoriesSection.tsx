import React from 'react';
import { Button } from '@/components/ui/button';
import { Leaf, Smartphone, TrendingUp, Users } from 'lucide-react';
import { Link } from 'react-router-dom'; // Added Link import

const CategoriesSection = () => {
  const categories = [
    {
      name: "IoT Sensors",
      description: "Real-time field monitoring",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop&crop=center",
      count: "Smart devices",
      link: "/farmer" // IoT sensors are part of the Farmer IoT Dashboard
    },
    {
      name: "Farmer Dashboard",
      description: "Live field intelligence",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop&crop=center",
      count: "AI insights",
      link: "/farmer"
    },
    {
      name: "Marketplace",
      description: "Direct farm-to-consumer",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop&crop=center",
      count: "Fresh produce",
      link: "/shop"
    },
    {
      name: "Transparency",
      description: "Trust & sustainability",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&crop=center",
      count: "Verified farms",
      link: "/transparency"
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Smartphone className="h-12 w-12 text-primary dark:text-[#F8F8F2] mx-auto mb-6 animate-float" />
          <h2 className="font-serif text-4xl lg:text-5xl text-primary dark:text-white mb-6">
            Smart Agriculture Ecosystem
          </h2>
          <p className="text-lg text-gray-700 dark:text-[#F8F8F2] max-w-2xl mx-auto">
            From IoT sensors to consumer transparency, Rooted connects every part of the 
            agricultural supply chain with intelligent technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <Link 
              key={index} 
              to={category.link} 
              className="group cursor-pointer animate-fade-in focus:outline-none focus:ring-4 focus:ring-primary/20 rounded-xl transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
              aria-label={`Navigate to ${category.name} - ${category.description}`}
              tabIndex={0}
              role="button"
              aria-describedby={`category-${index}-desc`}
            >
              <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl active:shadow-inner transition-all duration-300 transform group-hover:scale-105 group-focus:scale-105 active:scale-95">
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-serif text-xl font-semibold mb-1">{category.name}</h3>
                  <p id={`category-${index}-desc`} className="text-sm opacity-90 mb-2">{category.description}</p>
                  <span className="text-xs bg-white/20 px-2 py-1 rounded-full">{category.count}</span>
                </div>
                {/* Enhanced hover overlay to indicate clickability */}
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-white text-center">
                    <div className="text-lg font-semibold mb-2">Click to explore</div>
                    <div className="text-sm opacity-90">{category.name}</div>
                    <div className="text-xs opacity-75 mt-1">→</div>
                  </div>
                </div>
                {/* Focus indicator */}
                <div className="absolute inset-0 border-2 border-transparent group-focus:border-primary/40 rounded-xl pointer-events-none" />
                {/* Subtle glow effect on hover */}
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
                {/* Animated border on hover */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/30 rounded-xl pointer-events-none transition-colors duration-300" />
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/farmer">
            <Button 
              variant="outline"
              size="lg"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 text-lg font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Explore Rooted Features
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
