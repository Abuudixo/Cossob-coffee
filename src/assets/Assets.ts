
import React from 'react';
import { MenuItem, GalleryItem } from '../types';



export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Classic Espresso',
    description: 'Rich, intense, and perfectly balanced single origin beans.',
    category: 'Hot',
    image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '2',
    name: 'Velvet Latte',
    description: 'Smooth steamed milk over a double shot of our house blend.',
    category: 'Hot',
    image: 'https://images.unsplash.com/photo-1536939459926-301728717817?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '3',
    name: 'Ossob Cold Brew',
    description: '18-hour steep for a low-acid, chocolatey finish.',
    category: 'Cold',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '4',
    name: 'Iced Pistachio Latte',
    description: 'Nutty, creamy, and refreshing with crushed pistachios.',
    category: 'Cold',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '5',
    name: 'Royal Gold Mocha',
    description: 'Infused with edible gold flakes and premium Belgian chocolate.',
    category: 'Specialty',
    image: 'https://images.unsplash.com/photo-1544787210-22bb83063857?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '6',
    name: 'Signature V60',
    description: 'Hand-poured perfection showcasing seasonal floral notes.',
    category: 'Specialty',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '7',
    name: 'Butter Croissant',
    description: 'Flaky, golden layers baked fresh every morning.',
    category: 'Snacks',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '8',
    name: 'Tiramisu Tart',
    description: 'Coffee-soaked sponge in a crisp cocoa pastry shell.',
    category: 'Snacks',
    image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&q=80&w=400'
  }
];

export const GALLERY_IMAGES: GalleryItem[] = [
  { id: 'g1', url: 'https://i.pinimg.com/1200x/58/f1/5d/58f15d30d31ed1710df9df1b9052a4ff.jpg', alt: 'Coffee preparation' },
  { id: 'g2', url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=800', alt: 'Cafe interior' },
  { id: 'g3', url: 'https://i.pinimg.com/1200x/ea/ab/97/eaab9749ef2fae088cc80f35d0421319.jpg', alt: 'Counter' },
  { id: 'g4', url: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=800', alt: 'Cozy seating' },
  { id: 'g5', url: 'https://i.pinimg.com/1200x/4b/16/0a/4b160a1dc55439ab5fbb5ae9d309bd98.jpg', alt: 'Indoor' },
  { id: 'g6', url: 'https://i.pinimg.com/1200x/33/59/b5/3359b500c679e6e8c0e53447c08c8abb.jpg', alt: 'Capuchino art' }
];
