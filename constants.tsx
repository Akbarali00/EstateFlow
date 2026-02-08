
import { PropertyType, ListingType, UserRole, Listing, User } from './types';

export const CITIES = ['New York', 'Los Angeles', 'Chicago', 'Miami', 'Austin', 'San Francisco'];

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    email: 'john@example.com',
    name: 'John Doe',
    role: UserRole.USER,
    profileImage: 'https://picsum.photos/seed/u1/200',
    savedListings: ['l1', 'l3'],
    verified: true
  },
  {
    id: 'u2',
    email: 'sarah@realty.com',
    name: 'Sarah Realtor',
    role: UserRole.REALTOR,
    profileImage: 'https://picsum.photos/seed/u2/200',
    savedListings: [],
    bio: 'Top luxury agent in the tri-state area with 10+ years experience.',
    phone: '+1 234 567 8900',
    verified: true
  },
  {
    id: 'u3',
    email: 'admin@estateflow.com',
    name: 'System Admin',
    role: UserRole.ADMIN,
    profileImage: 'https://picsum.photos/seed/u3/200',
    savedListings: [],
    verified: true
  }
];

export const MOCK_LISTINGS: Listing[] = [
  {
    id: 'l1',
    title: 'Modern Minimalist Apartment',
    description: 'A beautiful high-floor apartment with panoramic city views and floor-to-ceiling windows. Perfect for professionals.',
    price: 3500,
    type: ListingType.RENT,
    propertyType: PropertyType.APARTMENT,
    rooms: 2,
    bathrooms: 2,
    area: 1200,
    location: {
      address: '450 Park Avenue',
      city: 'New York',
      lat: 40.7614,
      lng: -73.9718
    },
    images: ['https://picsum.photos/seed/prop1/800/600', 'https://picsum.photos/seed/prop1b/800/600'],
    ownerId: 'u2',
    ownerName: 'Sarah Realtor',
    createdAt: Date.now() - 86400000 * 5,
    views: 1240,
    status: 'ACTIVE'
  },
  {
    id: 'l2',
    title: 'Luxury Villa with Private Pool',
    description: 'Stunning villa located in a quiet neighborhood. Features a gourmet kitchen, private backyard pool, and smart home technology.',
    price: 1250000,
    type: ListingType.SALE,
    propertyType: PropertyType.VILLA,
    rooms: 5,
    bathrooms: 4,
    area: 4500,
    location: {
      address: '12 Ocean Drive',
      city: 'Miami',
      lat: 25.7617,
      lng: -80.1918
    },
    images: ['https://picsum.photos/seed/prop2/800/600', 'https://picsum.photos/seed/prop2b/800/600'],
    ownerId: 'u2',
    ownerName: 'Sarah Realtor',
    createdAt: Date.now() - 86400000 * 2,
    views: 3500,
    status: 'ACTIVE'
  },
  {
    id: 'l3',
    title: 'Cozy Studio in Downtown',
    description: 'Efficient and well-lit studio in the heart of the city. Close to all transit and amenities.',
    price: 2200,
    type: ListingType.RENT,
    propertyType: PropertyType.APARTMENT,
    rooms: 1,
    bathrooms: 1,
    area: 550,
    location: {
      address: '220 N State St',
      city: 'Chicago',
      lat: 41.8818,
      lng: -87.6231
    },
    images: ['https://picsum.photos/seed/prop3/800/600'],
    ownerId: 'u2',
    ownerName: 'Sarah Realtor',
    createdAt: Date.now() - 86400000 * 10,
    views: 800,
    status: 'ACTIVE'
  },
  {
    id: 'l4',
    title: 'Traditional Family Home',
    description: 'Spacious backyard, 3-car garage, and top-rated school district. Ideal for families looking for space.',
    price: 750000,
    type: ListingType.SALE,
    propertyType: PropertyType.HOUSE,
    rooms: 4,
    bathrooms: 3,
    area: 2800,
    location: {
      address: '99 Oak Lane',
      city: 'Austin',
      lat: 30.2672,
      lng: -97.7431
    },
    images: ['https://picsum.photos/seed/prop4/800/600'],
    ownerId: 'u2',
    ownerName: 'Sarah Realtor',
    createdAt: Date.now() - 86400000 * 1,
    views: 450,
    status: 'ACTIVE'
  }
];
