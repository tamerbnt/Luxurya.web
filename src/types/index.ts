export interface Facility {
  id: string;
  name: string;
  slug: string;
  accent: string;
  icon: string;
}

export interface Service {
  name: string;
  description: string;
}

export interface MembershipTier {
  id: string;
  name: string;
  description: string;
  price: string;
  features: string[];
  popular?: boolean;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  hours: string;
  phone: string;
  mapUrl: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  facility: string;
  avatar: string;
}

export interface NavItem {
  label: string;
  path: string;
}
