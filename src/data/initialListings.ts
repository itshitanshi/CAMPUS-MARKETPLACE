import { Listing } from '../types';

export const INITIAL_LISTINGS: Listing[] = [
  {
    id: 'list-1',
    name: 'Data Structures & Algorithms in C++ (4th Ed)',
    category: 'Books',
    price: 450,
    condition: 'Like New',
    description: 'Barely used, zero highlights or pen marks. Perfect reference for CS201 & CS301 modules. Includes handwritten quick-revision sheet for exam prep.',
    imageUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=800&q=80',
    sellerName: 'Ananya Sharma',
    sellerHostel: 'Block B, Room 304',
    contactNumber: '+91 98765 43210',
    createdAt: '2 hours ago'
  },
  {
    id: 'list-2',
    name: 'Hero Sprint 21-Speed Mountain Cycle',
    category: 'Cycles',
    price: 3800,
    condition: 'Good',
    description: 'Dual disc brakes, smooth gear shifting, and sturdy alloy frame. Fitted with a heavy-duty combination wire lock and water bottle holder.',
    imageUrl: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80',
    sellerName: 'Rohan Verma',
    sellerHostel: 'Men\'s Hostel 7, Room 112',
    contactNumber: '+91 98123 88765',
    createdAt: '5 hours ago'
  },
  {
    id: 'list-3',
    name: 'Casio FX-991EX ClassWiz Scientific Calculator',
    category: 'Electronics',
    price: 850,
    condition: 'Like New',
    description: 'Essential for engineering exams with matrix, vector & solar power features. 552 functions, works flawlessly. Original hard slide-on cover included.',
    imageUrl: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=800&q=80',
    sellerName: 'Vikram Patel',
    sellerHostel: 'Block A, Room 502',
    contactNumber: '+91 97654 12309',
    createdAt: '1 day ago'
  },
  {
    id: 'list-4',
    name: 'Minimalist LED Study Desk Lamp (3 Color Modes)',
    category: 'Other',
    price: 350,
    condition: 'Good',
    description: 'Rechargeable USB desk lamp with dimmable warm white and cool daylight modes. Flexible gooseneck, super lightweight for late night studying.',
    imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    sellerName: 'Priya Sundaram',
    sellerHostel: 'Ladies Hostel 2, Room 208',
    contactNumber: '+91 99887 66554',
    createdAt: '1 day ago'
  }
];

export const PRESET_IMAGE_SUGGESTIONS = [
  { label: 'Textbook / Notebook', url: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=800&q=80', category: 'Books' },
  { label: 'Course Notes / Novel', url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80', category: 'Books' },
  { label: 'Mountain Bicycle', url: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80', category: 'Cycles' },
  { label: 'City Bicycle', url: 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=800&q=80', category: 'Cycles' },
  { label: 'Scientific Calculator', url: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=800&q=80', category: 'Electronics' },
  { label: 'Wireless Earbuds', url: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80', category: 'Electronics' },
  { label: 'Laptop Stand / Accessories', url: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80', category: 'Electronics' },
  { label: 'Desk Lamp / Dorm Gear', url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80', category: 'Other' }
];
