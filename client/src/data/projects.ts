export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  techStack: string[];
  liveUrl: string;
  image: string;
  category: string;
}

export const projects: Project[] = [
  {
    slug: "logibill",
    title: "LogiBill",
    tagline: "Logistics Billing & Invoice Management",
    description: "A comprehensive billing and invoice management platform for logistics companies, automating complex billing workflows and reducing manual processing time by 70%.",
    problem: "Logistics companies were spending 15+ hours per week on manual invoice processing, leading to billing errors and delayed payments.",
    solution: "Built a full-stack billing automation platform with real-time invoice generation, automated reconciliation, and a client-facing portal for transparent billing history.",
    techStack: ["React", "Node.js", "PostgreSQL", "Express", "Tailwind CSS", "Stripe API"],
    liveUrl: "https://logibill.app",
    image: "/images/logibill.png",
    category: "SaaS Platform"
  },
  {
    slug: "talencor",
    title: "Talencor",
    tagline: "Talent Acquisition & Recruitment Platform",
    description: "An intelligent recruitment platform that streamlines the hiring pipeline from job posting to offer management, helping HR teams reduce time-to-hire by 40%.",
    problem: "Recruitment teams were managing candidates across spreadsheets and email chains, losing top talent due to slow response times and disorganized workflows.",
    solution: "Developed a unified recruitment platform with automated candidate scoring, pipeline management, interview scheduling integration, and collaborative hiring tools.",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "OpenAI API", "AWS S3"],
    liveUrl: "https://talencor.com",
    image: "/images/talencor.png",
    category: "Web Application"
  },
  {
    slug: "tsg-fulfillment",
    title: "TSG Fulfillment",
    tagline: "E-Commerce Fulfillment & Warehouse Management",
    description: "A warehouse management system that handles order fulfillment, inventory tracking, and shipping logistics for e-commerce businesses processing 10,000+ orders monthly.",
    problem: "Growing e-commerce businesses needed a scalable fulfillment solution that could integrate with multiple sales channels and shipping carriers without expensive enterprise software.",
    solution: "Built a custom WMS with real-time inventory sync across Shopify, Amazon, and WooCommerce, automated pick-pack-ship workflows, and carrier rate comparison.",
    techStack: ["React", "Node.js", "MongoDB", "Redis", "Shopify API", "ShipStation API"],
    liveUrl: "https://tsgfulfillment.com",
    image: "/images/tsg-fulfillment.png",
    category: "Enterprise System"
  },
  {
    slug: "rpm-auto-sales",
    title: "RPM Auto Sales",
    tagline: "Automotive Dealership Management Platform",
    description: "A comprehensive dealer management system for independent auto dealerships, handling inventory, customer relationships, financing, and compliance in one unified platform.",
    problem: "Independent dealerships relied on outdated dealer management systems that were expensive, clunky, and couldn't handle modern digital marketing and online sales channels.",
    solution: "Created a modern DMS with vehicle inventory management, CRM, lead tracking from multiple sources, financing calculator integration, and automated compliance documentation.",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Cloudinary", "Twilio"],
    liveUrl: "https://rpmautosales.com",
    image: "/images/rpm-auto.png",
    category: "Business Platform"
  }
];
