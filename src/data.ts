import { Service, Review, GalleryImage, Stat } from './types';

export const SERVICES: Service[] = [
  // Hair Services
  { id: 'h1', category: 'Hair Services', name: 'Haircut', icon: 'Scissors' },
  { id: 'h2', category: 'Hair Services', name: 'Hairstyling', icon: 'Wind' },
  { id: 'h3', category: 'Hair Services', name: 'Hair Extensions', icon: 'Zap' },
  { id: 'h4', category: 'Hair Services', name: 'Hair Threading', icon: 'Infinity' },
  { id: 'h5', category: 'Hair Services', name: 'Perms', icon: 'RotateCw' },
  { id: 'h6', category: 'Hair Services', name: 'Blow Dry', icon: 'Fan' },
  { id: 'h7', category: 'Hair Services', name: 'Dreadlocks', icon: 'Layers' },
  { id: 'h8', category: 'Hair Services', name: 'Balayage', icon: 'Palette' },
  { id: 'h9', category: 'Hair Services', name: 'Braids', icon: 'Hash' },
  { id: 'h10', category: 'Hair Services', name: 'Shampoo & Conditioning', icon: 'Droplets' },
  
  // Beauty Services
  { id: 'b1', category: 'Beauty Services', name: 'Eyebrow Threading', icon: 'Zap' },
  { id: 'b2', category: 'Beauty Services', name: 'Brow Lamination', icon: 'Sparkles' },
  { id: 'b3', category: 'Beauty Services', name: 'Lash Lift & Perms', icon: 'Eye' },
  { id: 'b4', category: 'Beauty Services', name: 'Eyelash Extensions', icon: 'EyeOff' },
  { id: 'b5', category: 'Beauty Services', name: 'Microblading', icon: 'PenTool' },
  { id: 'b6', category: 'Beauty Services', name: 'Professional Makeup', icon: 'Smile' },
  
  // Skin Care
  { id: 's1', category: 'Skin Care', name: 'Acne Treatments', icon: 'Activity' },
  { id: 's2', category: 'Skin Care', name: 'Luxury Facials', icon: 'User' },
  { id: 's3', category: 'Skin Care', name: 'Body Waxing', icon: 'Zap' },
  { id: 's4', category: 'Skin Care', name: 'Laser Hair Removal', icon: 'ZapOff' },
  
  // Nails & Grooming
  { id: 'n1', category: 'Nails & Grooming', name: 'Acrylic Nails', icon: 'Hand' },
  { id: 'n2', category: 'Nails & Grooming', name: 'Manicure & Pedicure', icon: 'Flower2' },
  { id: 'n3', category: 'Nails & Grooming', name: 'Professional Shaving', icon: 'LifeBuoy' },
  
  // Spa & Wellness
  { id: 'w1', category: 'Spa & Wellness', name: 'Luxury Massage', icon: 'Waves' },
  { id: 'w2', category: 'Spa & Wellness', name: 'Thai Massage', icon: 'Moon' },
  { id: 'w3', category: 'Spa & Wellness', name: 'Body Spa', icon: 'Heart' },
  
  // Bridal
  { id: 'br1', category: 'Bridal & Special Events', name: 'Bridal Services', icon: 'Crown' },
  { id: 'br2', category: 'Bridal & Special Events', name: 'Event Makeup', icon: 'Star' },
];

export const REVIEWS: Review[] = [
  { id: 'r1', name: 'Priya Sharma', rating: 5, text: 'Excellent service and professional staff. Highly recommended!', date: '2 weeks ago' },
  { id: 'r2', name: 'Rahul Das', rating: 5, text: 'Beautiful ambiance and amazing spa experience. Truly relaxing.', date: '1 month ago' },
  { id: 'r3', name: 'Anjali Gogoi', rating: 5, text: 'Best salon experience in Doimukh. Loved the bridal makeup service!', date: '3 months ago' },
  { id: 'r4', name: 'Mousumi Devi', rating: 5, text: 'The facial treatments here are world-class. My skin feels amazing.', date: '1 month ago' },
];

export const STATS: Stat[] = [
  { label: 'Happy Reviews', value: 473, suffix: '+' },
  { label: 'Professional Services', value: 40, suffix: '+' },
  { label: 'Satisfied Clients', value: 1000, suffix: '+' },
  { label: 'Years Experience', value: 8, suffix: '+' },
];

export const GALLERY: GalleryImage[] = [
  { id: 'g1', url: '/images/hair.png', title: 'Hair Styling', category: 'Hair' },
  { id: 'g2', url: '/images/bridal.png', title: 'Bridal Makeup', category: 'Makeup' },
  { id: 'g3', url: '/images/spa.png', title: 'Spa Treatments', category: 'Wellness' },
  { id: 'g4', url: '/images/nails.png', title: 'Nail Art', category: 'Nails' },
  { id: 'g5', url: '/images/facial.png', title: 'Facial Treatments', category: 'Skin' },
  { id: 'g6', url: '/images/beauty.png', title: 'Beauty Services', category: 'Beauty' },
];
