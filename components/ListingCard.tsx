
import React from 'react';
import { Bed, Bath, Maximize, MapPin, Heart } from 'lucide-react';
import { Listing, ListingType } from '../types';

interface ListingCardProps {
  listing: Listing;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onClick: (id: string) => void;
}

const ListingCard: React.FC<ListingCardProps> = ({ listing, isFavorite, onToggleFavorite, onClick }) => {
  return (
    <div 
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-slate-200"
      onClick={() => onClick(listing.id)}
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={listing.images[0]} 
          alt={listing.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-900 shadow-sm uppercase tracking-wider">
          For {listing.type}
        </div>
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(listing.id);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-all duration-300 ${
            isFavorite ? 'bg-red-500 text-white' : 'bg-white/80 text-slate-600 hover:bg-white hover:text-red-500'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate pr-2">
            {listing.title}
          </h3>
          <span className="text-xl font-bold text-blue-600 whitespace-nowrap">
            ${listing.price.toLocaleString()}{listing.type === ListingType.RENT ? <span className="text-sm text-slate-400">/mo</span> : ''}
          </span>
        </div>

        <div className="flex items-center text-slate-500 text-sm mb-4">
          <MapPin className="w-3.5 h-3.5 mr-1 text-slate-400" />
          <span className="truncate">{listing.location.address}, {listing.location.city}</span>
        </div>

        <div className="grid grid-cols-3 gap-2 border-t border-slate-100 pt-4">
          <div className="flex items-center text-slate-600">
            <Bed className="w-4 h-4 mr-2 text-blue-500" />
            <span className="text-sm font-medium">{listing.rooms} Beds</span>
          </div>
          <div className="flex items-center text-slate-600">
            <Bath className="w-4 h-4 mr-2 text-blue-500" />
            <span className="text-sm font-medium">{listing.bathrooms} Baths</span>
          </div>
          <div className="flex items-center text-slate-600">
            <Maximize className="w-4 h-4 mr-2 text-blue-500" />
            <span className="text-sm font-medium">{listing.area} ft²</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;
