export type ProductCondition = "Nuovo" | "Come nuovo" | "Ottimo stato" | "Usato";
export type ProductStatus = "attivo" | "venduto" | "archiviato";
export type PromotionType = "evidenza" | "galleria" | "urgente";
export type SkillLevel = "Principiante" | "Intermedio" | "Avanzato" | "Professionista";

export interface Product {
  id: string;
  title: string;
  price: number;
  condition: ProductCondition;
  category: string;
  subcategory?: string;
  brand: string;
  size?: string;
  level?: SkillLevel;
  yearPurchased?: number;
  kmDriven?: number;
  youtubeUrl?: string;
  location: string;
  imageUrl: string;
  images: string[];
  sellerId: string;
  postedAt: string;
  createdAt: string;
  views: number;
  status: ProductStatus;
  shippingAvailable: boolean;
  negotiable: boolean;
  isGift: boolean;
  isPromoted?: boolean;
  promotionType?: PromotionType;
  description?: string;
}

export type AuthProvider = "email" | "google" | "facebook" | "apple";

export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  emailVerified?: boolean;
  password?: string;
  avatar: string;
  rating: number;
  reviewCount: number;
  isVerified: boolean;
  phoneVerified?: boolean;
  isTopSeller?: boolean;
  bio?: string;
  location: string;
  memberSince: string;
  authProvider?: AuthProvider;
  favorites: string[];
  savedSearches: string[];
  activeListings: number;
  soldListings: number;
  archivedListings: number;
}

export interface SocialUserData {
  provider: AuthProvider;
  email: string;
  name: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

export interface Subcategory {
  id: string;
  name: string;
  categoryId: string;
}

export interface CommunityPost {
  id: string;
  userId: string;
  content: string;
  imageUrl?: string;
  likes: number;
  comments: number;
  timestamp: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  productId: string;
  text: string;
  images: string[];
  createdAt: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participants: string[];
  productId: string;
  lastMessage: string;
  lastMessageSenderId: string;
  updatedAt: string;
  unreadCount: number;
}

export interface Review {
  id: string;
  fromUserId: string;
  toUserId: string;
  productId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface SavedSearch {
  id: string;
  name: string;
  filters: Record<string, string | number | boolean>;
  createdAt: string;
  notificationFrequency: "immediata" | "giornaliera" | "settimanale" | "mai";
}

export type NotificationType =
  | "messaggio"
  | "preferito_prezzo"
  | "recensione"
  | "annuncio_venduto"
  | "ricerca_salvata"
  | "sistema";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  link?: string;
}

export interface Report {
  id: string;
  reason: string;
  notes?: string;
  reporterUserId: string;
  productId?: string;
  userId?: string;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}
