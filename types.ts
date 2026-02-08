
export enum UserRole {
  USER = 'USER',
  REALTOR = 'REALTOR',
  ADMIN = 'ADMIN'
}

export enum PropertyType {
  APARTMENT = 'APARTMENT',
  HOUSE = 'HOUSE',
  VILLA = 'VILLA',
  OFFICE = 'OFFICE'
}

export enum ListingType {
  SALE = 'SALE',
  RENT = 'RENT'
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  profileImage: string;
  phone?: string;
  savedListings: string[];
  bio?: string;
  verified: boolean;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  type: ListingType;
  propertyType: PropertyType;
  rooms: number;
  bathrooms: number;
  area: number;
  location: {
    address: string;
    city: string;
    lat: number;
    lng: number;
  };
  images: string[];
  videoUrl?: string;
  ownerId: string;
  ownerName: string;
  createdAt: number;
  views: number;
  status: 'ACTIVE' | 'PENDING' | 'SOLD' | 'ARCHIVED';
}

export interface Booking {
  id: string;
  listingId: string;
  userId: string;
  realtorId: string;
  date: string;
  time: string;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
  message: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: number;
  listingId?: string;
}

export interface Transaction {
  id: string;
  userId: string;
  listingId: string;
  amount: number;
  type: 'RENT' | 'PURCHASE';
  status: 'COMPLETED' | 'PENDING' | 'FAILED';
  date: number;
}
