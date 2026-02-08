
import React, { useState, useEffect } from 'react';
// Fix: Import Home icon as HomeIcon to avoid naming collision with the Home page component
import { Home as HomeIcon } from 'lucide-react';
import { User, Listing, UserRole } from './types';
import { MOCK_USERS, MOCK_LISTINGS } from './constants';
import Navbar from './components/Navbar';
// Fix: Import missing ListingCard component
import ListingCard from './components/ListingCard';
import Home from './pages/Home';
import Listings from './pages/Listings';
import PropertyDetails from './pages/PropertyDetails';
import Auth from './pages/Auth';
import Admin from './pages/Admin';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState('home');
  const [pageParams, setPageParams] = useState<any>({});
  const [listings, setListings] = useState<Listing[]>(MOCK_LISTINGS);
  const [favorites, setFavorites] = useState<string[]>([]);

  // Navigation Logic
  const handleNavigate = (page: string, params: any = {}) => {
    setCurrentPage(page);
    setPageParams(params);
    window.scrollTo(0, 0);
  };

  const toggleFavorite = (id: string) => {
    if (!user) {
      handleNavigate('login');
      return;
    }
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home 
            listings={listings} 
            favorites={favorites} 
            onToggleFavorite={toggleFavorite} 
            onNavigate={handleNavigate} 
          />
        );
      case 'listings':
        return (
          <Listings 
            listings={listings} 
            favorites={favorites} 
            onToggleFavorite={toggleFavorite} 
            onNavigate={handleNavigate}
            initialQuery={pageParams.query}
          />
        );
      case 'details':
        const listing = listings.find(l => l.id === pageParams.id);
        if (!listing) return <div className="p-20 text-center">Listing not found</div>;
        return (
          <PropertyDetails 
            listing={listing} 
            isFavorite={favorites.includes(listing.id)} 
            onToggleFavorite={toggleFavorite} 
            onBack={() => handleNavigate('listings')}
          />
        );
      case 'login':
        return (
          <Auth 
            onLogin={(u) => {
              setUser(u);
              handleNavigate('home');
            }}
            onBack={() => handleNavigate('home')}
          />
        );
      case 'admin':
        if (user?.role !== UserRole.ADMIN) {
          handleNavigate('home');
          return null;
        }
        return <Admin listings={listings} />;
      case 'favorites':
        const favListings = listings.filter(l => favorites.includes(l.id));
        return (
          <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold mb-8">My Favorites</h1>
            {favListings.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {favListings.map(l => (
                  // Fix: Use ListingCard component instead of the Listings page component for grid items
                  <ListingCard 
                    key={l.id} 
                    listing={l} 
                    isFavorite={favorites.includes(l.id)} 
                    onToggleFavorite={toggleFavorite} 
                    onClick={(id) => handleNavigate('details', { id })}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-3xl border border-dashed">
                <p className="text-slate-500">You haven't saved any listings yet.</p>
                <button 
                  onClick={() => handleNavigate('listings')}
                  className="mt-4 text-blue-600 font-bold"
                >
                  Start exploring &rarr;
                </button>
              </div>
            )}
          </div>
        );
      default:
        return <Home listings={listings} favorites={favorites} onToggleFavorite={toggleFavorite} onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        user={user} 
        onNavigate={handleNavigate} 
        onLogout={handleLogout} 
        currentPage={currentPage}
      />
      <main className="flex-1">
        {renderPage()}
      </main>
      
      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              {/* Fix: Use HomeIcon instead of Home (the page component) which does not accept a className prop */}
              <div className="bg-blue-600 p-2 rounded-lg"><HomeIcon className="w-5 h-5" /></div>
              <span className="text-2xl font-bold">EstateFlow</span>
            </div>
            <p className="text-slate-400">Making the dream of owning a home a reality for everyone, everywhere.</p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li><button onClick={() => handleNavigate('listings')}>All Properties</button></li>
              <li><button onClick={() => handleNavigate('home')}>Market Trends</button></li>
              <li><button>Agent Directory</button></li>
              <li><button>Price Calculator</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-slate-400">
              <li><button>Help Center</button></li>
              <li><button>Terms of Service</button></li>
              <li><button>Privacy Policy</button></li>
              <li><button>Contact Us</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Newsletter</h4>
            <p className="text-slate-400 mb-4 text-sm">Get the latest property updates direct to your inbox.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Your email" className="bg-slate-800 border-none rounded-lg px-4 py-2 flex-1 focus:ring-2 focus:ring-blue-600" />
              <button className="bg-blue-600 px-4 py-2 rounded-lg font-bold">Join</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} EstateFlow Real Estate Platform. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;
