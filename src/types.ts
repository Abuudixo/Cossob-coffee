
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  image: string;
  category: 'Hot' | 'Cold' | 'Specialty' | 'Snacks';
}

export interface GalleryItem {
  id: string;
  url: string;
  alt: string;
}

export interface Testimonial {
  id: string;
  author: string;
  text: string;
  role: string;
}
