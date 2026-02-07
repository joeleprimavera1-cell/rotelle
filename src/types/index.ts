// Common types for the application

export interface User {
  id: string;
  email: string;
  name: string;
  nickname?: string;
  bio?: string;
  avatar_url?: string;
  region?: string;
  province?: string;
  city?: string;
  email_verified: boolean;
  phone?: string;
  phone_verified: boolean;
  created_at: Date;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  parent_id?: string;
  sort_order: number;
}

export interface Listing {
  id: string;
  user_id: string;
  title: string;
  description: string;
  category_id: string;
  subcategory_id?: string;
  condition: "Nuovo" | "Come nuovo" | "Buono" | "Accettabile";
  price?: number;
  price_negotiable: boolean;
  is_free: boolean;
  region: string;
  province: string;
  city: string;
  slug: string;
  status: "active" | "sold" | "archived" | "pending";
  views_count: number;
  sold_at?: Date;
  promoted_until?: Date;
  gallery_active: boolean;
  urgent_active: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface ListingSpecific {
  id: string;
  listing_id: string;
  size?: string;
  brand?: string;
  level?: string;
  purchase_year?: number;
  km_driven?: number;
  youtube_url?: string;
}

export interface ListingImage {
  id: string;
  listing_id: string;
  image_url: string;
  sort_order: number;
}

export interface Message {
  id: string;
  sender_id: string;
  receiver_id: string;
  listing_id: string;
  content: string;
  read_at?: Date;
  created_at: Date;
}

export interface Feedback {
  id: string;
  from_user_id: string;
  to_user_id: string;
  listing_id: string;
  rating: number;
  comment?: string;
  created_at: Date;
}
