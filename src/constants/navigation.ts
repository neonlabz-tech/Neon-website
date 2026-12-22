export const ROUTES = {
  home: "/",
  about: "/about",
  services: "/services",
  portfolio: "/portfolio",
  blog: "/blog",
  contact: "/contact",
  privacy: "/privacy-policy",
  terms: "/terms",
} as const;

export const MAIN_NAV_LINKS = [
  { label: "Home", href: ROUTES.home, iconName: "home" },
  { label: "About", href: ROUTES.about, iconName: "sparkles" },
  { label: "Products", href: "#products", iconName: "products" },
  { label: "Services", href: ROUTES.services, iconName: "services" },
  { label: "Portfolio", href: ROUTES.portfolio, iconName: "folder" },
  // { label: "Insights", href: ROUTES.blog, iconName: "book" },
] as const;

export const NAV_PRODUCTS = [
  {
    title: "Tudy",
    description: "Tuition management software for institutes",
    href: "https://tudy.lk",
    iconName: "graduationCap",
  },
  {
    title: "Suvai Menu",
    description: "QR digital menu & table ordering for restaurants",
    href: "https://suvaimenu.com",
    iconName: "utensils",
  },
] as const;

export const NAV_FEATURED_SERVICES = [
  {
    title: "E-Commerce Solutions",
    description: "High-converting storefronts & checkout flows",
    href: "/services/ecommerce-solutions",
    iconName: "shoppingBag",
  },
  {
    title: "Website Development",
    description: "Websites, custom web apps, portals & APIs",
    href: "/services/website-development",
    iconName: "globe",
  },
  {
    title: "Mobile Applications",
    description: "Cross-platform iOS & Android experiences",
    href: "/services/mobile-applications",
    iconName: "smartphone",
  },
  {
    title: "UI/UX Design",
    description: "Intuitive interfaces & scalable design systems",
    href: "/services/ui-ux-design",
    iconName: "palette",
  },
] as const;

export const FOOTER_NAVIGATE_LINKS = [
  { label: "Home", href: ROUTES.home },
  { label: "About Us", href: ROUTES.about },
  { label: "Services", href: ROUTES.services },
  { label: "Portfolio", href: ROUTES.portfolio },
  // { label: "Insights", href: ROUTES.blog },
] as const;

export const FOOTER_SOLUTION_LINKS = [
  { label: "E-Commerce Solutions", href: "/services/ecommerce-solutions" },
  { label: "Website Development", href: "/services/website-development" },
  { label: "Mobile Applications", href: "/services/mobile-applications" },
  { label: "SaaS & Cloud Platforms", href: "/services/saas-solutions" },
  { label: "Custom ERP / CRM", href: "/services/erp-crm-solutions" },
  { label: "Creative & Digital Growth", href: "/services?category=creative" },
] as const;

export const FOOTER_RESOURCE_LINKS = [
  { label: "Let’s Connect", href: ROUTES.contact },
  // { label: "Scope Estimator", href: "/#estimator" },
  { label: "FAQs", href: "/#faq" },
  { label: "Privacy Policy", href: ROUTES.privacy },
  { label: "Terms of Use", href: ROUTES.terms },
] as const;
