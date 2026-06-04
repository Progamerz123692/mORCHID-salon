export interface Service {
  id: string;
  category: string;
  name: string;
  description?: string;
  icon?: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  title: string;
  category: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
}
