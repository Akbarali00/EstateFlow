
import React, { useState } from 'react';
import { Bed, Bath, Maximize, MapPin, Share2, Heart, Calendar, MessageCircle, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { Listing, ListingType } from '../types';

interface PropertyDetailsProps {
  listing: Listing;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onBack: () => void;
}

const PropertyDetails: React.FC<PropertyDetailsProps> = ({ listing, isFavorite, onToggleFavorite, onBack }) => {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [bookingForm, setBookingForm] = useState({ date: '', time: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const nextImage = () => setCurrentImgIndex((prev) => (prev + 1) % listing.images.length);
  const prevImage = () => setCurrentImgIndex((prev) => (prev - 1 + listing.images.length) % listing.images.length);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <button 
          onClick={onBack}
          className="flex items-center text-slate-500 hover:text-slate-900 mb-6 transition-colors"
        >
          <ChevronLeft className="w-5 h-5 mr-1" />
          Back to listings
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Gallery */}
            <div className="relative h-[450px] rounded-3xl overflow-hidden shadow-xl bg-slate-200">
              <img 
                src={listing.images[currentImgIndex]} 
                alt={listing.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-between px-4">
                <button onClick={prevImage} className="bg-white/80 p-2 rounded-full hover:bg-white shadow-lg transition-all"><ChevronLeft /></button>
                <button onClick={nextImage} className="bg-white/80 p-2 rounded-full hover:bg-white shadow-lg transition-all"><ChevronRight /></button>
              </div>
              <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-lg text-sm backdrop-blur-md">
                {currentImgIndex + 1} / {listing.images.length}
              </div>
            </div>

            {/* Header Info */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                      {listing.type}
                    </span>
                    <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                      {listing.propertyType}
                    </span>
                  </div>
                  <h1 className="text-4xl font-extrabold text-slate-900 mb-2">{listing.title}</h1>
                  <div className="flex items-center text-slate-500">
                    <MapPin className="w-4 h-4 mr-1 text-blue-500" />
                    {listing.location.address}, {listing.location.city}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-blue-600">
                    ${listing.price.toLocaleString()}
                    {listing.type === ListingType.RENT && <span className="text-lg text-slate-400">/mo</span>}
                  </div>
                  <div className="flex gap-2 mt-4 justify-end">
                    <button className="p-3 bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100"><Share2 className="w-5 h-5" /></button>
                    <button 
                      onClick={() => onToggleFavorite(listing.id)}
                      className={`p-3 rounded-xl transition-all ${isFavorite ? 'bg-red-500 text-white' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}
                    >
                      <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 border-y border-slate-100 py-6 mb-6">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-50 p-3 rounded-2xl text-blue-600"><Bed /></div>
                  <div><p className="text-xs text-slate-400 font-bold uppercase">Bedrooms</p><p className="font-bold">{listing.rooms}</p></div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-blue-50 p-3 rounded-2xl text-blue-600"><Bath /></div>
                  <div><p className="text-xs text-slate-400 font-bold uppercase">Bathrooms</p><p className="font-bold">{listing.bathrooms}</p></div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-blue-50 p-3 rounded-2xl text-blue-600"><Maximize /></div>
                  <div><p className="text-xs text-slate-400 font-bold uppercase">Area</p><p className="font-bold">{listing.area} sqft</p></div>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-4">Description</h3>
              <p className="text-slate-600 leading-relaxed mb-6">{listing.description}</p>
              
              <div className="bg-blue-50 p-4 rounded-xl flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5" />
                <p className="text-sm text-blue-800">Verified Listing: This property has been checked by our administration for accuracy and authenticity.</p>
              </div>
            </div>
          </div>

          {/* Sidebar / Forms */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 sticky top-28">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Schedule a Viewing
              </h3>
              
              {success ? (
                <div className="bg-green-50 text-green-700 p-6 rounded-2xl text-center animate-in zoom-in duration-300">
                  <CheckCircle2 className="w-12 h-12 mx-auto mb-2" />
                  <p className="font-bold">Booking Request Sent!</p>
                  <p className="text-sm opacity-80">The agent will contact you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Date</label>
                      <input 
                        type="date" 
                        required
                        className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-600"
                        value={bookingForm.date}
                        onChange={(e) => setBookingForm({...bookingForm, date: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Time</label>
                      <input 
                        type="time" 
                        required
                        className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-600"
                        value={bookingForm.time}
                        onChange={(e) => setBookingForm({...bookingForm, time: e.target.value})}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Your Message</label>
                    <textarea 
                      rows={3}
                      placeholder="I'm interested in viewing this property..."
                      className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-600"
                      value={bookingForm.message}
                      onChange={(e) => setBookingForm({...bookingForm, message: e.target.value})}
                    />
                  </div>
                  <button 
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 active:scale-[0.98] disabled:opacity-50"
                  >
                    {isSubmitting ? 'Sending...' : 'Book Visit'}
                  </button>
                </form>
              )}

              <div className="mt-8 pt-8 border-t border-slate-100">
                <div className="flex items-center gap-4 mb-6">
                  <img src="https://picsum.photos/seed/agent/100" className="w-14 h-14 rounded-full" />
                  <div>
                    <p className="font-bold text-slate-900">{listing.ownerName}</p>
                    <p className="text-xs text-slate-400 font-bold uppercase">Listing Agent</p>
                  </div>
                </div>
                <button className="w-full flex items-center justify-center gap-2 border border-slate-200 py-3 rounded-xl font-bold text-slate-700 hover:bg-slate-50 transition-colors">
                  <MessageCircle className="w-5 h-5 text-blue-600" />
                  Start Live Chat
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
