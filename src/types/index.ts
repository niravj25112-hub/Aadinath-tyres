export type VehicleCategory = 'car' | 'bike' | 'truck' | 'tractor';

export interface TyreProduct {
  id: string;
  brand: string;
  model: string;
  category: VehicleCategory;
  popularSizes: string[];
  description: string;
  image?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  source?: 'nano' | 'flash' | 'system';
  timestamp: number;
}
