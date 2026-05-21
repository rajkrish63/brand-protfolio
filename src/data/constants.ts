import React from 'react';
import { PenTool, Image as ImageIcon, Layout, Box, Smartphone, Palette } from 'lucide-react';

export const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'Works', href: '#works' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

export interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
}

export const servicesData: Service[] = [
  {
    icon: React.createElement(PenTool, { className: "size-8 text-cyan-400 mb-4" }),
    title: "Logo Design",
    description: "Modern logo systems for startups and brands.",
    features: ["Minimal logos", "Brand marks", "Typography systems"]
  },
  {
    icon: React.createElement(ImageIcon, { className: "size-8 text-orange-400 mb-4" }),
    title: "Poster Design",
    description: "Premium cinematic posters for marketing campaigns.",
    features: ["Event posters", "Product campaigns", "Social creatives"]
  },
  {
    icon: React.createElement(Layout, { className: "size-8 text-cyan-400 mb-4" }),
    title: "Brand Identity",
    description: "Complete visual branding systems for businesses.",
    features: ["Brand guidelines", "Color systems", "Typography"]
  },
  {
    icon: React.createElement(Smartphone, { className: "size-8 text-orange-400 mb-4" }),
    title: "Social Media",
    description: "High-converting social media designs.",
    features: ["Instagram creatives", "Ad banners", "Story templates"]
  },
  {
    icon: React.createElement(Box, { className: "size-8 text-cyan-400 mb-4" }),
    title: "Packaging Design",
    description: "Modern packaging and label design systems.",
    features: ["Product packaging", "Label systems", "Print-ready assets"]
  },
  {
    icon: React.createElement(Palette, { className: "size-8 text-orange-400 mb-4" }),
    title: "UI Visual Design",
    description: "Premium website and app visual concepts.",
    features: ["Landing pages", "Mobile UI", "Design systems"]
  }
];

export interface Project {
  id: number;
  title: string;
  category: string;
  img: string;
}

export const featuredProjects: Project[] = [
  { id: 1, title: "Nova Coffee Branding", category: "Brand Identity", img: "https://images.unsplash.com/photo-1557425955-df376b5903c8?q=80&w=1470&auto=format&fit=crop" },
  { id: 2, title: "UrbanX Campaign", category: "Poster Design", img: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=1470&auto=format&fit=crop" },
  { id: 3, title: "Glow Fitness Identity", category: "Logo Design", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop" },
  { id: 4, title: "Melo Cafe Packaging", category: "Packaging Design", img: "https://images.unsplash.com/photo-1595908129746-5741f543e3eb?q=80&w=1470&auto=format&fit=crop" },
  { id: 5, title: "Vision Studio Social", category: "Social Media Design", img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1374&auto=format&fit=crop" },
  { id: 6, title: "Pulse Wear Brand", category: "Brand Identity", img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1470&auto=format&fit=crop" },
  { id: 7, title: "Zenith Architecture Web", category: "Web Design", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1470&auto=format&fit=crop" },
  { id: 8, title: "Lumina App UI", category: "UI/UX Design", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1470&auto=format&fit=crop" }
];

export const categories = ["All", "Brand Identity", "Poster Design", "Packaging Design", "Social Media Design", "Logo Design", "Web Design", "UI/UX Design"];

export interface Review {
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
}

export const reviewsData: Review[] = [
  {
    name: "Alex Sterling",
    role: "CEO, Nova Coffee",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop",
    content: "Panda Praba completely transformed our brand identity. Their attention to detail and cinematic approach to design gave us a premium feel that instantly elevated our market presence.",
    rating: 5,
  },
  {
    name: "Sarah Jenkins",
    role: "CMO, UrbanX",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop",
    content: "The poster campaign they designed for us was nothing short of spectacular. They perfectly captured the gritty, modern aesthetic we were aiming for.",
    rating: 5,
  },
  {
    name: "Michael Chang",
    role: "Founder, Glow Fitness",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop",
    content: "Working with this studio was a breeze. They delivered a logo and UI system that feels fluid, modern, and absolutely stunning across all platforms.",
    rating: 5,
  }
];

export const CONTACT_SERVICES = [
  "Brand Identity",
  "UI/UX Design",
  "Web Development",
  "Marketing & Strategy",
  "Poster & Print Design",
  "Other"
];

export const statsData = [
  { value: "120+", label: "Projects Completed" },
  { value: "50+", label: "Brand Identities" },
  { value: "5", label: "Years Experience" },
  { value: "98%", label: "Client Satisfaction" },
];

export const AVATARS = [
  { src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop", fallback: "JD", tooltip: "Jane Doe - Lead Designer" },
  { src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop", fallback: "JS", tooltip: "John Smith - Art Director" },
  { src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop", fallback: "AW", tooltip: "Alice Wong - UI/UX" },
  { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop", fallback: "MJ", tooltip: "Mike Johnson - Developer" },
  { src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop", fallback: "SD", tooltip: "Sarah Davis - Branding" },
];

export const WHATSAPP_NUMBER = "1234567890"; // Replace with actual number
