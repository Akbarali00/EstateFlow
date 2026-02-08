
import React, { useState, useEffect } from 'react';
import { Search, MapPin, Building, Sparkles } from 'lucide-react';
import { Listing, ListingType, PropertyType } from '../types';
import ListingCard from '../components/ListingCard';
import { getMarketInsights } from '../services/geminiService';

interface HomeProps {
  listings: Listing[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onNavigate: (page: string, params?: any) => void;
}

const Home: React.FC<HomeProps> = ({ listings, favorites, onToggleFavorite, onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [insight, setInsight] = useState<string>('Loading market insights...');

  useEffect(() => {
    getMarketInsights('New York').then(setInsight);
  }, []);

  const featuredListings = listings.slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/hero/1920/1080" 
            alt="Hero Background" 
            className="w-full h-full object-cover brightness-50"
          />
        </div>
        
        <div className="relative z-10 max-w-4xl w-full px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-lg">
            Your Future <span className="text-blue-400">Home</span> Starts Here
          </h1>
          <p className="text-xl text-slate-200 mb-10 max-w-2xl mx-auto drop-shadow-md">
            The modern way to find luxury apartments and premium houses.
            Secure, verified, and personalized.
          </p>

          <div className="bg-white p-2 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2 max-w-3xl mx-auto">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search by city, neighborhood, or ZIP..."
                className="w-full pl-12 pr-4 py-4 rounded-xl text-slate-900 focus:outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button 
              onClick={() => onNavigate('listings', { query: searchQuery })}
              className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
            >
              <Search className="w-5 h-5" />
              Find Property
            </button>
          </div>
        </div>
      </div>

      {/* Featured Sections */}
      <div className="max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-blue-600 font-bold mb-2 uppercase tracking-widest text-sm">
              <Sparkles className="w-4 h-4" />
              Featured Opportunities
            </div>
            <h2 className="text-4xl font-bold text-slate-900">Recent Listings</h2>
          </div>
          <button 
            onClick={() => onNavigate('listings')}
            className="text-blue-600 font-bold hover:underline"
          >
            View all properties &rarr;
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredListings.map(listing => (
            <ListingCard 
              key={listing.id} 
              listing={listing} 
              isFavorite={favorites.includes(listing.id)}
              onToggleFavorite={onToggleFavorite}
              onClick={(id) => onNavigate('details', { id })}
            />
          ))}
        </div>
      </div>

      {/* AI Insights Bar */}
      <div className="bg-slate-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-500/20 p-2 rounded-lg">
              <Sparkles className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">AI Market Pulse</p>
              <p className="text-slate-200">{insight}</p>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('listings')}
            className="border border-slate-700 px-6 py-2 rounded-lg hover:bg-slate-800 transition-colors"
          >
            Explore Data
          </button>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-slate-50 py-24 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-slate-900 mb-2">12k+</div>
              <div className="text-slate-500">Properties Listed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-slate-900 mb-2">450+</div>
              <div className="text-slate-500">Top Rated Agents</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-slate-900 mb-2">9.5k</div>
              <div className="text-slate-500">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-slate-900 mb-2">24/7</div>
              <div className="text-slate-500">Expert Support</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
