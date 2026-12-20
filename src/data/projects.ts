export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category:
    | "Accounting / Business"
    | "Healthcare / Chiropractic"
    | "Hospitality / Restaurant"
    | "Business / Corporate"
    | "E-Commerce"
    | "Travel & Tourism";
  description: string;
  impact: string;
  image: string;
  technologies: string[];
  liveUrl: string;
  githubUrl?: string;
  featured: boolean;
  year: string;
}

export const projectsData: Project[] = [
  {
    id: "cloudpath-accounting",
    number: "01",
    title: "CloudPath Accounting",
    subtitle: "Online CPA Firm & Financial Services Website",
    category: "Accounting / Business",
    description:
      "A professional accounting website designed to present bookkeeping, corporate and personal tax, GST filing, payroll, and CFO advisory services with a clean layout, fixed monthly pricing, and user-friendly navigation.",
    impact:
      "Streamlined online consultation booking and financial service discovery for Alberta small businesses with clear messaging and accessible service pages.",
    image: "/images/projects/cloudpath-accounting.png",
    technologies: ["Responsive Design", "HTML5", "CSS3", "JavaScript", "SEO", "Booking Flow"],
    liveUrl: "https://cloudpathaccounting.ca/",
    featured: true,
    year: "2026"
  },
  {
    id: "royal-city-chiropractic",
    number: "02",
    title: "Royal City Chiropractic",
    subtitle: "Chiropractic Clinic & Appointment Booking Website",
    category: "Healthcare / Chiropractic",
    description:
      "A professional chiropractic clinic website featuring healthcare services, treatment information, conditions treated, patient resources, and online appointment booking functionality for a clinic in Guelph, Ontario.",
    impact:
      "Simplified patient access to gentle chiropractic care with prominent same-week online booking, clear clinic details, and structured health resources.",
    image: "/images/projects/royal-city-chiropractic.png",
    technologies: ["WordPress", "PHP", "Block Editor", "Contact Form 7", "Responsive Design", "SEO"],
    liveUrl: "https://guelphchiropractor.com/",
    featured: true,
    year: "2026"
  },
  {
    id: "the-everest-pass",
    number: "03",
    title: "The Everest Pass",
    subtitle: "Pub & Grill Restaurant Website — Coleman, Alberta",
    category: "Hospitality / Restaurant",
    description:
      "A responsive website for The Everest Pass Pub & Grill showcasing authentic Himalayan cuisine, classic pub favorites, menu highlights, table reservations, and online ordering through an engaging, easy-to-navigate interface.",
    impact:
      "Created an inviting digital dining experience with direct reservation pathways, menu browsing, and streamlined online ordering.",
    image: "/images/projects/the-everest-pass.png",
    technologies: ["WordPress", "Custom Theme", "Block Editor", "Contact Form 7", "PHP", "Responsive Design"],
    liveUrl: "https://theeverestpass.ca/",
    featured: true,
    year: "2026"
  },
  {
    id: "evp-center",
    number: "04",
    title: "EVP Center",
    subtitle: "Edmonton Volleyball Facility & Programs Portal",
    category: "Business / Corporate",
    description:
      "A structured and accessible website for Edmonton's premier volleyball facility, communicating programs, youth camps, lessons, court rentals, pickleball, fitness, and events with integrated online registration.",
    impact:
      "Unified program information, event scheduling, court rental inquiries, and WooCommerce registration checkout into one accessible platform.",
    image: "/images/projects/evp-center.png",
    technologies: ["WordPress", "Elementor Pro", "WooCommerce", "Square Payments", "PHP", "Responsive Design"],
    liveUrl: "https://evpcenter.com/",
    featured: true,
    year: "2026"
  },
  {
    id: "pabis-collection",
    number: "05",
    title: "Pabis Collection",
    subtitle: "Curated Fashion E-Commerce Platform",
    category: "E-Commerce",
    description:
      "A stylish, responsive e-commerce web platform engineered for a premier fashion label. Built with Laravel, offering seamless catalog browsing, dynamic cart operations, categorized collections, and checkout flows with tailored responsive design.",
    impact:
      "Delivered a fluid shopping experience with sub-second page transitions and intuitive order processing for fashion consumers.",
    image: "/images/projects/pabis-collection.png",
    technologies: ["Laravel", "PHP", "MySQL", "CSS3", "JavaScript", "Bootstrap", "Blade"],
    liveUrl: "https://pabiscollection.com/",
    githubUrl: "https://github.com/binodray123",
    featured: true,
    year: "2025"
  },
  {
    id: "expedition-explorers",
    number: "06",
    title: "Expedition Explorers",
    subtitle: "Adventure Tourism & Tour Booking Portal",
    category: "Travel & Tourism",
    description:
      "Australian adventure travel company website curating remote expeditions, immersive itineraries, and gear checklists. Engineered with custom WordPress architectures and dynamic tour data management for seasonal departures.",
    impact:
      "Enhanced expedition discovery with visually rich destination galleries and structured itinerary roadmaps.",
    image: "/images/projects/expedition-explorer.png",
    technologies: ["WordPress", "Elementor", "HTML5", "MySQL", "CSS3", "JavaScript"],
    liveUrl: "https://expeditionexplorers.com.au/",
    githubUrl: "https://github.com/binodray123",
    featured: true,
    year: "2024"
  }
];
