
export interface Artwork {
  id: string;
  title: string;
  dimensions: string;
  date: string;
  imageUrl: string;
  medium: string;
  description?: string;
  layoutClass?: string; // e.g., 'col-span-7', 'h-[80vh]'
}

export enum Page {
  Home = 'home',
  About = 'about',
  Contact = 'contact'
}
