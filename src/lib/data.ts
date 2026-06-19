export type Job = {
  role: string;
  company: string;
  date: string;
};

export type Project = {
  name: string;
  url: string;
  category: string;
  featured?: boolean;
};

export type Social = {
  label: string;
  href: string;
};

export const experience: Job[] = [
  { role: "Chief Technology Officer", company: "Donorcom", date: "2026-Present" },
  { role: "Full-stack Engineer", company: "Donorcom", date: "2025" },
  { role: "Backend Engineer", company: "Blavior", date: "2025" },
];

export const projects: Project[] = [
  { name: "Donorcom", url: "https://donorcom.org", category: "Healthcare", featured: true },
  { name: "Blavior", url: "https://blavior.io/", category: "Real Estate", featured: true },
  { name: "TrustElect", url: "", category: "Online Services", featured: true },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const archiveProjects = projects.filter((p) => !p.featured);

export const socials: Social[] = [
  { label: "GitHub", href: "https://github.com/conficiusa" },
  { label: "Twitter / X", href: "https://twitter.com/conficiusadda" },
  { label: "Email", href: "mailto:me@conficiusadda.me" },
  { label: "RSS", href: "/feed.xml" },
];
