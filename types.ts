import { ReactNode } from 'react';

export interface Service {
  id: number;
  title: string;
  subtitle: string;
  desc: string;
  icon: ReactNode;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  oab: string;
  bio: string;
  img: string;
}

export interface Testimonial {
  id: number;
  text: string;
  author: string;
  detail: string;
}

export interface NavLink {
  name: string;
  href: string;
}