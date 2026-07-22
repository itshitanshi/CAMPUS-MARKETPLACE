export type Category = 'Books' | 'Cycles' | 'Electronics' | 'Other';

export type Condition = 'Like New' | 'Good' | 'Fair';

export interface Listing {
  id: string;
  name: string;
  category: Category;
  price: number; // in Rupees ₹
  condition: Condition;
  description: string;
  imageUrl: string;
  imageBase64?: string;
  sellerId?: string;
  sellerName: string;
  sellerHostel: string;
  contactNumber: string;
  sellerPhoto?: string;
  createdAt: string;
  isNew?: boolean;
  isUploading?: boolean;
}

export interface NewListingFormData {
  name: string;
  category: Category;
  price: string;
  condition: Condition;
  description: string;
  sellerName: string;
  sellerHostel: string;
  contactNumber: string;
  imageUrl: string;
  imageBase64?: string;
}

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  firstName: string;
  photoURL: string | null;
}

