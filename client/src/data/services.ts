export interface ServiceTier {
  title: string;
  price: string;
  description: string;
  features: string[];
  highlight?: boolean;
  cta: string;
}

export const services: ServiceTier[] = [
  {
    title: "Business Website Package",
    price: "$5K – $8K",
    description: "A custom, high-performance website built to convert visitors into customers.",
    features: [
      "Custom React/Next.js website",
      "Mobile-responsive design",
      "Hosting & DNS setup",
      "Basic SEO optimization",
      "Contact form integration",
      "Analytics dashboard",
      "30 days post-launch support"
    ],
    cta: "Get Started"
  },
  {
    title: "Web Application MVP",
    price: "$15K – $25K",
    description: "A production-ready web application with full-stack architecture, built to scale.",
    features: [
      "Full-stack application development",
      "User authentication & authorization",
      "Database design & implementation",
      "API integration & development",
      "Admin dashboard",
      "CI/CD pipeline setup",
      "90 days post-launch support"
    ],
    highlight: true,
    cta: "Let's Build"
  },
  {
    title: "Technical Consulting",
    price: "$150 – $200/hr",
    description: "Expert guidance on architecture, infrastructure, and DevOps for your technical challenges.",
    features: [
      "Architecture review & planning",
      "Infrastructure assessment",
      "DevOps & deployment strategy",
      "Performance optimization",
      "Security audit",
      "Team mentorship",
      "Ongoing advisory retainer available"
    ],
    cta: "Book a Call"
  }
];
