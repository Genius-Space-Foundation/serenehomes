export type PropertyStatus = "SALE" | "RENT";

export type PropertyCategory =
  | "RESIDENTIAL"
  | "COMMERCIAL"
  | "LAND"
  | "VILLA"
  | "APARTMENT";

export interface PropertyImage {
  id: string;
  url: string;
  alt: string;
  order: number;
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  description: string;
  status: PropertyStatus;
  category: PropertyCategory;
  price: number;
  currency: string;
  beds: number;
  baths: number;
  areaSqft: number;
  city: string;
  country: string;
  address: string;
  lat?: number | null;
  lng?: number | null;
  featured: boolean;
  images: PropertyImage[];
  agentId?: string | null;
  agent?: Agent | null;
  createdAt: string | Date;
}

export interface Agent {
  id: string;
  slug: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  photoUrl: string;
  bio: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  country: string;
  rating: number;
  quote: string;
  avatarUrl: string;
  published: boolean;
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  coverUrl: string;
  publishedAt: string | Date;
  readTime?: string;
}

export interface Lead {
  id: string;
  type: "INQUIRY" | "CALL" | "CONTACT";
  name: string;
  email: string;
  phone: string;
  message?: string | null;
  propertyId?: string | null;
  status: "NEW" | "CONTACTED" | "CLOSED";
  createdAt: string | Date;
}

