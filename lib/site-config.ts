export const siteConfig = {
  name: "GrowthSphere Digital",
  shortName: "GrowthSphere",
  tagline: "Growth engineering for ambitious Indian businesses.",
  description:
    "GrowthSphere Digital builds high-ranking SEO strategies and high-converting websites for businesses across India — from local clinics and real estate developers to schools and e-commerce brands.",
  url: "https://growthsphere.digital",
  email: "siddhantsinha989@gmail.com",
  phone: "+91 7979098902",
  address: "D/20 Saroaj sadan ajanta colony Patna, Bihar, 800024",
  mapEmbedSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3597.388122533426!2d85.09561967437607!3d25.625241014232266!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed5700674da8e1%3A0x84e34c777c2ce7!2sD%2F20%20Saroj%20Sadan%20Keshri%20Nagar%20Patna!5e0!3m2!1sen!2sin!4v1784263895106!5m2!1sen!2sin",
  social: {
    instagram: "https://www.instagram.com/siddhantsinha999/?hl=en",
    linkedin: "https://www.linkedin.com/in/siddhant-sinha-06a337b3/",
    twitter: "https://x.com/siddhantsinha91",
  },
} as const;

export const navLinks = [
  { label: "Home", href: "#top" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#portfolio" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export type Service = {
  id: string;
  title: string;
  description: string;
  icon:
    | "search"
    | "code"
    | "gauge"
    | "mappin"
    | "building"
    | "zap"
    | "layout"
    | "palette"
    | "trending";
};

export const services: Service[] = [
  {
    id: "seo",
    title: "SEO",
    description:
      "Full-funnel search strategy built on real keyword intent, content architecture and authority building — engineered to rank, not just audit.",
    icon: "search",
  },
  {
    id: "web-dev",
    title: "Website Development",
    description:
      "Fast, modern, conversion-first websites built on production-grade stacks — no bloated builders, no template ceilings.",
    icon: "code",
  },
  {
    id: "technical-seo",
    title: "Technical SEO",
    description:
      "Crawl budget, indexation, Core Web Vitals and structured data — the invisible plumbing that decides whether Google trusts your site.",
    icon: "gauge",
  },
  {
    id: "local-seo",
    title: "Local SEO",
    description:
      "Own the map pack in your city. Location pages, citations and review velocity built for businesses that live and die by local search.",
    icon: "mappin",
  },
  {
    id: "gbp",
    title: "Google Business Profile Optimization",
    description:
      "Category strategy, geo-tagged media and post cadence that turn your GBP into a genuine lead channel, not a dormant listing.",
    icon: "building",
  },
  {
    id: "performance",
    title: "Website Performance Optimization",
    description:
      "Sub-second load times and buttery Core Web Vitals — because a beautiful site that loads slowly is a beautiful site nobody sees.",
    icon: "zap",
  },
  {
    id: "landing-pages",
    title: "Landing Page Design",
    description:
      "Campaign-specific pages engineered around a single job: turning paid and organic traffic into booked calls and filled forms.",
    icon: "layout",
  },
  {
    id: "ui-ux",
    title: "UI/UX Design",
    description:
      "Interfaces designed around how people actually decide — clear hierarchy, honest copy, and friction removed from every step.",
    icon: "palette",
  },
  {
    id: "cro",
    title: "Conversion Rate Optimization",
    description:
      "Structured testing on your highest-traffic pages so every visitor you already have has a better shot at becoming a customer.",
    icon: "trending",
  },
];

export const stats = [
  { id: "projects", label: "Projects Delivered", value: 150, suffix: "+" },
  { id: "keywords", label: "Keywords Ranked #1–3", value: 5200, suffix: "+" },
  { id: "clients", label: "Happy Clients", value: 10, suffix: "+" },
  { id: "years", label: "Years of Experience", value: 3, suffix: "+" },
];

export const processSteps = [
  {
    id: "discovery",
    number: "01",
    title: "Discovery",
    description:
      "We map your market, your competitors and where your current site or SEO is leaking opportunity — no strategy starts blind.",
  },
  {
    id: "strategy",
    number: "02",
    title: "Strategy",
    description:
      "A prioritised roadmap covering keywords, content, technical fixes and design direction, sequenced for fastest impact first.",
  },
  {
    id: "development",
    number: "03",
    title: "Development",
    description:
      "Design and build happen in tandem — every page is engineered for speed, structure and search from the first commit.",
  },
  {
    id: "optimization",
    number: "04",
    title: "Optimization",
    description:
      "We tune Core Web Vitals, on-page SEO and conversion paths against real user behaviour, not assumptions.",
  },
  {
    id: "growth",
    number: "05",
    title: "Growth",
    description:
      "Monthly reporting on rankings, traffic and leads — with the roadmap continuously revised as your market moves.",
  },
];

export const portfolioItems = [
  {
    id: "bihar-realty",
    client: "Bihar Realty Group",
    category: "Real Estate",
    result: "3.2x organic leads in 5 months",
    description:
      "Rebuilt sitewide information architecture and launched location-specific landing pages across 12 Bihar cities.",
    gradient: "from-cyan-400/30 via-blue-600/20 to-transparent",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "apollo-homeo",
    client: "Apollo Homeopathy Clinic",
    category: "Healthcare",
    result: "#1 local pack ranking, Patna",
    description:
      "Local SEO and Google Business Profile overhaul focused on review velocity and geo-specific service pages.",
    gradient: "from-violet-500/30 via-fuchsia-500/15 to-transparent",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "urbancart",
    client: "UrbanCart",
    category: "E-commerce",
    result: "45% lift in checkout conversion",
    description:
      "Full CRO pass on the product and checkout funnel, backed by structured A/B testing over eight weeks.",
    gradient: "from-emerald-400/25 via-teal-500/15 to-transparent",
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "edunext",
    client: "EduNext Institutes",
    category: "Education",
    result: "210% growth in organic traffic",
    description:
      "Content-led SEO strategy and a rebuilt admissions site engineered for mobile-first enquiry conversion.",
    gradient: "from-amber-400/25 via-orange-500/15 to-transparent",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "greenacre",
    client: "GreenAcre Estates",
    category: "Real Estate",
    result: "60% lower cost-per-lead",
    description:
      "High-converting landing pages paired with technical SEO cleanup that fixed years of indexation issues.",
    gradient: "from-sky-400/25 via-cyan-500/15 to-transparent",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "medfirst",
    client: "MedFirst Health",
    category: "Healthcare",
    result: "4x branded search volume",
    description:
      "Full technical SEO rebuild plus a Core Web Vitals pass that took mobile load time from 6.1s to 1.4s.",
    gradient: "from-rose-400/25 via-pink-500/15 to-transparent",
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=800&auto=format&fit=crop"
  },
];

export const testimonials = [
  {
    id: "t1",
    quote:
      "Our organic leads more than tripled within a quarter. GrowthSphere actually understands how Bihar's local search behaves — most agencies don't.",
    name: "Rajeev Kumar",
    role: "Director",
    company: "Bihar Realty Group",
  },
  {
    id: "t2",
    quote:
      "We finally rank above every other clinic in Patna for the searches that matter. The Google Business Profile work alone changed our patient volume.",
    name: "Dr. Ananya Sinha",
    role: "Founder",
    company: "Apollo Homeopathy Clinic",
  },
  {
    id: "t3",
    quote:
      "The new site loads instantly and our checkout conversion jumped noticeably in the first month. Communication was sharp the entire way through.",
    name: "Vikram Chandra",
    role: "Head of Growth",
    company: "UrbanCart",
  },
  {
    id: "t4",
    quote:
      "Enquiries from organic search more than doubled. They treated our admissions funnel like a product, not just a marketing checklist.",
    name: "Priya Verma",
    role: "Marketing Head",
    company: "EduNext Institutes",
  },
  {
    id: "t5",
    quote:
      "Technical SEO fixes we'd ignored for years got resolved in weeks. Rankings and site speed both improved almost immediately.",
    name: "Sanjay Mehta",
    role: "Co-founder",
    company: "GreenAcre Estates",
  },
];

export const technologies = [
  "Next.js",
  "Google Search Console",
  "Google Analytics",
  "Ahrefs",
  "SEMrush",
  "Google Business Profile",
  "WordPress",
  "Google Ads",
  "Figma",
  "Google PageSpeed",
];

export const faqs = [
  {
    id: "f1",
    question: "How soon will I see results from SEO?",
    answer:
      "Technical fixes and Google Business Profile changes often move within 2–4 weeks. Competitive keyword rankings typically build over 3–6 months — we report progress monthly so nothing is a black box.",
  },
  {
    id: "f2",
    question: "Do you work with clinics, real estate and e-commerce specifically?",
    answer:
      "Yes — those are three of our core verticals, alongside local businesses, startups and educational institutions. Each comes with its own search and conversion behaviour, and our strategy is built around that.",
  },
  {
    id: "f3",
    question: "Can you build the website and handle SEO together?",
    answer:
      "That's how we prefer to work. Building the site and the SEO strategy together means technical SEO is baked in from the first commit instead of retrofitted later.",
  },
  {
    id: "f4",
    question: "What does a typical engagement cost?",
    answer:
      "It depends on scope — a local SEO retainer looks very different from a full website rebuild with ongoing CRO. Book a free consultation and we'll give you a clear, itemised proposal, not a vague range.",
  },
  {
    id: "f5",
    question: "Do you only work with businesses in Bihar?",
    answer:
      "No — we're based in Patna but work with businesses across India. Local SEO work is naturally geo-specific, but website development, technical SEO and CRO are location-agnostic.",
  },
  {
    id: "f6",
    question: "How do we get started?",
    answer:
      "Book a free consultation using the button above. We'll audit your current presence, walk you through where the opportunity is, and outline next steps — no obligation.",
  },
];
