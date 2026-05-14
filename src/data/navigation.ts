import type { NavItem, SectionContent } from "../types";

export const architectureSections: SectionContent[] = [
  {
    image_path: "/images/platforms-new.png",
    alt: "Platforms",
    title: "Platforms",
    excerpt: "Standardizing hardware interfaces to enable plug-and-play mission capability integration.",
    url: "/platforms/",
    btn_label: "Explore Platforms",
  },
  {
    image_path: "/images/c2-new.png",
    alt: "C2",
    title: "C2",
    excerpt: "Defining unclassified standards for command and control across the joint force.",
    url: "/c2/",
    btn_label: "Explore C2",
  },
  {
    image_path: "/images/autonomy-new.png",
    alt: "Autonomy",
    title: "Autonomy",
    excerpt: "Accelerating the development and deployment of trusted autonomous capabilities.",
    url: "/autonomy/",
    btn_label: "Explore Autonomy",
  },
  {
    image_path: "/images/weapons-new.png",
    alt: "Weapons",
    title: "Weapons",
    excerpt: "Open standards for the next generation of precision guided munitions.",
    url: "/weapons/",
    btn_label: "Explore Weapons",
  },
  {
    image_path: "/images/terrestrial-new.png",
    alt: "Terrestrial",
    title: "Terrestrial",
    excerpt: "Modern, scalable architectures for ground-based mission systems and networks.",
    url: "/terrestrial/",
    btn_label: "Explore Terrestrial",
  },
];

export const navItems: NavItem[] = [
  { title: "Home", url: "/" },
  {
    title: "Open Architectures",
    items: architectureSections.map(s => ({ title: s.title, url: s.url })),
  },
  { title: "Prometheus Flame", url: "/prometheus-flame/", class: "nav-prometheus" },
  { title: "About Us", url: "/about/" },
  { title: "Feedback", url: "/feedback/" },
];
