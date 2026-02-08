
import React, { useState, useMemo } from 'react';
import { Filter, Map as MapIcon, Grid, SlidersHorizontal, Search, ChevronDown } from 'lucide-react';
import { Listing, PropertyType, ListingType } from '../types';
import ListingCard from '../components/ListingCard';
import { CITIES } from '../constants';

interface ListingsProps {
  listings: Listing[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onNavigate: (page: string, params?: any) => void;
  initialQuery?: string;
}

const Listings: React.FC<ListingsProps> = ({ listings, favorites, onToggleFavorite, onNavigate, initialQuery = '' }) => {
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [search, setSearch] = useState(initialQuery);
  const [filterType, setFilterType] = useState<ListingType | 'ALL'>('ALL');
  const [propertyType, setPropertyType] = useState<PropertyType | 'ALL'>('ALL');
  const [city, setCity] = useState('ALL');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000000]);

  const filteredListings = useMemo(() => {
    return listings.filter(l => {
      const matchesSearch = l.title.toLowerCase().includes(search.toLowerCase()) || 
                           l.location.city.toLowerCase().includes(search.toLowerCase());
      const matchesType = filterType === 'ALL' || l.type === filterType;
      const matchesProperty = propertyType === 'ALL' || l.propertyType === propertyType;
      const matchesCity = city === 'ALL' || l.location.city === city;
      const matchesPrice = l.price >= priceRange[0] && l.price <= priceRange[1];
      
      return matchesSearch && matchesType && matchesProperty && matchesCity && matchesPrice;
    });
  }, [listings, search, filterType, propertyType, city, priceRange]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Search Header */}
      <div className="bg-white border-b border-slate-200 py-4 px-4 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search by neighborhood, city, or property name..."
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-3 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
            <select 
              className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as any)}
            >
              <option value="ALL">Any Type</option>
              <option value={ListingType.SALE}>For Sale</option>
              <option value={ListingType.RENT}>For Rent</option>
            </select>

            <select 
              className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            >
              <option value="ALL">All Cities</option>
              {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            <div className="h-8 w-px bg-slate-200 hidden lg:block" />

            <div className="flex bg-white border border-slate-200 rounded-lg p-1">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-slate-400'}`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setViewMode('map')}
                className={`p-1.5 rounded ${viewMode === 'map' ? 'bg-blue-100 text-blue-600' : 'text-slate-400'}`}
              >
                <MapIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <p className="text-slate-600">
            Showing <span className="font-bold text-slate-900">{filteredListings.length}</span> properties
          </p>
          <button className="flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-blue-600">
            <SlidersHorizontal className="w-4 h-4" />
            Sort: Newest
          </button>
        </div>

        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredListings.length > 0 ? (
              filteredListings.map(l => (
                <ListingCard 
                  key={l.id} 
                  listing={l} 
                  isFavorite={favorites.includes(l.id)}
                  onToggleFavorite={onToggleFavorite}
                  onClick={(id) => onNavigate('details', { id })}
                />
              ))
            ) : (
              <div className="col-span-full py-20 text-center">
                <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-10 h-10 text-slate-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">No results found</h3>
                <p className="text-slate-500">Try adjusting your filters or search query.</p>
              </div>
            )}
          </div>
        ) : (
          <div className="h-[600px] w-full bg-slate-200 rounded-2xl relative overflow-hidden flex items-center justify-center border-2 border-dashed border-slate-300">
            <div className="text-center p-8 bg-white/80 backdrop-blur-md rounded-xl shadow-xl">
              <MapIcon className="w-12 h-12 text-blue-500 mx-auto mb-4" />
              <h3 className="text-lg font-bold">Interactive Map Simulation</h3>
              <p className="text-sm text-slate-500 max-w-xs mx-auto mb-4">
                In a production environment, this would integrate with Google Maps or Mapbox showing {filteredListings.length} pins.
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {filteredListings.slice(0, 5).map(l => (
                  <span key={l.id} className="px-3 py-1 bg-blue-600 text-white text-xs rounded-full shadow-sm">
                    {l.title.split(' ')[0]} - ${l.price}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Listings;
