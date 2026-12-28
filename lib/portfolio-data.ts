export type Shot = { src: string; alt: string; caption: string; format: 'desktop' | 'mobile' };
export type WorkflowItem = {
  title: string;
  statusChip?: string;
};
export type Project = {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  summary: string;
  contribution: string;
  highlights: string[];
  color: string;
  ink: string;
  status: string;
  overview: string;
  audience: string;
  workflows: (string | WorkflowItem)[];
  planned?: string[];
  role: string;
  technologies: string[];
  decisions: string;
  results: string;
  live: string | null;
  source: string;
  cover: Shot;
  screenshots: Shot[];
};

function gallery(screenshots: [Shot, ...Shot[]]) {
  return { cover: screenshots[0], screenshots };
}

export const contact = {
  name: 'Maneesh Ettela',
  portrait: '/maneesh-ettela.jpg',
  role: 'Full-Stack Developer',
  email: 'ettelamaneesh@gmail.com',
  phoneDisplay: '+91 83282 84501',
  phoneUrl: 'tel:+918328284501',
  github: 'https://github.com/mani1715',
  source: 'https://github.com/mani1715/Maneesh-Portifolio',
  linkedin: '', // Unconfigured: awaiting verified profile URL
  resume: '/maneesh-ettela-resume.pdf',
  portfolio: '/maneesh-ettela-portfolio.pdf',
  degree: 'B.Tech in Artificial Intelligence and Machine Learning',
  college: 'Vasireddy Venkatadri Institute of Technology, Guntur',
  graduation: 'Expected April 2027',
  earlierEducation: [
    ['Intermediate (MPC)', 'NRI Junior College, Tenali · March 2023'],
    ['Secondary School Education', 'Chanakya High School, Vadlamudi · March 2021'],
  ],
  training: [
    ['Large Language Models', 'NPTEL'],
    ['Machine Learning Using Python', 'APSSDC · Project-based training'],
    ['Generative AI', 'Google Cloud (L4G)'],
    ['Data Analysis Using Python', 'Skill Development'],
    ['Responsive Web Design', 'freeCodeCamp'],
  ],
};

export const projects: Project[] = [
  {
    slug: 'maja-pixora',
    name: 'MAJA Invites + Pixora',
    shortName: 'MAJA + Pixora',
    category: 'Own startup',
    summary: 'Digital invitations and event galleries where guests can find their photos with a selfie.',
    contribution: 'I built a gallery where guests can find their event photos with a selfie. A background worker handles matching while guests browse.',
    highlights: ['React', 'FastAPI', 'Redis', 'Amazon Rekognition'],
    color: '#292039',
    ink: '#d5bff9',
    status: 'Live product',
    overview: 'A photographer might deliver thousands of pictures from one wedding. With Pixora, guests can scan an event QR code and use a selfie to find their pictures. MAJA Invites lets hosts design and share themed invitations for the same celebration.',
    audience: 'Hosts sharing invitations, guests looking for their photos and photographers publishing galleries.',
    workflows: [
      { title: 'Multilingual invitations for weddings and ceremonies', statusChip: 'Delivered' },
      { title: 'Live photo wall and guest galleries with QR access', statusChip: 'Delivered' },
      { title: 'Opt-in selfie search with Amazon Rekognition', statusChip: 'Delivered' },
      { title: 'Background photo indexing and search jobs with Redis', statusChip: 'Delivered' },
      { title: 'Private uploads to Amazon S3 and delivery through CloudFront', statusChip: 'Delivered' },
      { title: 'Razorpay signature checks and duplicate payment notification handling', statusChip: 'Delivered' },
      { title: 'Photographer portfolios and studio galleries', statusChip: 'Delivered' },
    ],
    planned: [
      'Direct WhatsApp guest notification and RSVP dispatch automation',
      'Advanced photographer CRM tooling, client invoicing, and automated contract workflows',
      'Community discussion channels and peer marketplace for photography studios'
    ],
    technologies: [
      'React (Vite)',
      'Native CSS (Pixora System)',
      'FastAPI',
      'PostgreSQL (JSONB)',
      'Redis & Background Workers',
      'AWS S3',
      'AWS CloudFront',
      'AWS Rekognition',
      'Razorpay',
      'Docker Compose',
      'Caddy'
    ],
    decisions: 'A Redis worker handles face matching so the gallery stays responsive while guests search. Before simultaneous uploads begin, the service reserves space against the studio’s quota. It validates images in Amazon S3 before serving them through CloudFront.',
    results: 'Hosts can share invitations and guests can open the gallery from the event QR code. Photographers can publish a portfolio and deliver each event through their own dashboard.',
    role: 'I built themed invitations, a publishing dashboard for photographers and a background worker that uses Amazon Rekognition to match guests with their photos.',
    source: 'https://github.com/mani1715/Maja-Invites',
    live: "https://majainvites.com/",
    ...gallery([
      { src: '/projects/maja-pixora/themes-desktop.webp', format: 'desktop', caption: 'Portfolio designs', alt: 'Pixora’s photography templates over an alpine wedding photograph' },
      { src: '/projects/maja-pixora/pix-mobile.webp', format: 'mobile', caption: 'Pixora on mobile', alt: 'Pixora homepage with an arched wedding portrait and a portfolio link' },
      { src: '/projects/maja-pixora/events-desktop.webp', format: 'desktop', caption: 'Gallery designs', alt: 'Three wedding photos illustrating a choice of event galleries' },
      { src: '/projects/maja-pixora/events-mobile.webp', format: 'mobile', caption: 'Choosing a gallery', alt: 'Wedding gallery selector on a phone' },
    ])
  },
  {
    slug: 'aishu-home-foods',
    name: 'Aishu Home Foods',
    shortName: 'Aishu Home Foods',
    category: 'Client project',
    summary: 'An online store for Andhra specialities with weight-based prices, order tracking and a staff dashboard.',
    contribution: 'I built the store and staff dashboard. At checkout, one database transaction validates prices, applies discounts and updates stock.',
    highlights: ['React', 'TypeScript', 'PostgreSQL', 'Supabase'],
    color: '#25372e',
    ink: '#c3d8b6',
    status: 'Live store · Payments in test mode',
    overview: 'Aishu Foods sells pickles, spice powders and sweets in multiple pack sizes. Customers can choose a weight, see the matching price and track an order. Staff manage products, stock and promotions in one place.',
    audience: 'Customers shopping for homemade foods and the staff responsible for pricing, stock and fulfilment.',
    workflows: [
      { title: 'NimbusPost shipping rates and parcel tracking', statusChip: 'Integrated' },
      { title: 'Pack sizes with prices that update as shoppers choose a weight', statusChip: 'Delivered' },
      { title: 'Cart discounts based on order value', statusChip: 'Delivered' },
      { title: 'Stock reservations during simultaneous checkouts', statusChip: 'Delivered' },
      { title: 'Guest checkout with phone verification and order tracking', statusChip: 'Delivered' },
      { title: 'Automatic restocking after cancellations or expired checkouts', statusChip: 'Delivered' },
      { title: 'Staff dashboard for orders, stock and promotions', statusChip: 'Delivered' },
    ],
    planned: [
      'Razorpay payment gateway activation (configured and verified in test mode)',
      'Automated courier dispatch',
      'WhatsApp order confirmation alerts and live delivery dispatch notifications'
    ],
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase PostgreSQL',
      'Supabase Auth',
      'Supabase Storage',
      'Deno Edge Functions', 'Razorpay (test mode)', 'NimbusPost', 'Hostinger'
    ],
    decisions: 'Checkout validates the price, applies discounts and deducts stock in one PostgreSQL transaction. If any step fails, the changes roll back together. Cancelled orders release their reserved stock.',
    results: 'I deployed the storefront on Hostinger, verified Razorpay in test mode and integrated NimbusPost for shipping rates and tracking. Automated courier dispatch is still planned.',
    role: 'I built the storefront and staff dashboard. I combined price validation, discounts and stock deductions in a single PostgreSQL transaction.',
    source: 'https://github.com/mani1715/food-',
    live: "https://aishufoods.com/",
    ...gallery([
      { src: '/projects/aishu-home-foods/store-desktop.webp', format: 'desktop', caption: 'Storefront', alt: 'Aishu Foods homepage featuring curry powders and rice mixes' },
      { src: '/projects/aishu-home-foods/aishu-mobile.webp', format: 'mobile', caption: 'Mobile storefront', alt: 'Aishu Foods mobile homepage with food categories and bottom navigation' },
      { src: '/projects/aishu-home-foods/products-desktop.webp', format: 'desktop', caption: 'Collection filters', alt: 'Pickle catalogue with search, dietary filters and product cards' },
      { src: '/projects/aishu-home-foods/list-mobile.webp', format: 'mobile', caption: 'Pack sizes and prices', alt: 'Mobile product cards with pack weights, prices and purchase controls' },
    ])
  },
  {
    slug: 'metechq',
    name: 'Metechq',
    shortName: 'Metechq',
    category: 'Freelance project',
    summary: 'An agency website with service estimates, consultation booking and a private workspace for each client.',
    contribution: 'I built a booking system and client portal. Project permissions control which files, tasks and conversations each client can access.',
    highlights: ['React', 'FastAPI', 'MongoDB', 'JWT'],
    color: '#233039',
    ink: '#b9d6e6',
    status: 'Live website',
    overview: 'Prospective clients can search completed work, estimate a service and book a consultation. The team receives enquiries in a staff inbox. After a project starts, clients can follow milestones, share files and discuss work in a private portal.',
    audience: 'People comparing services, clients following a project and the agency team delivering it.',
    workflows: [
      { title: 'Searchable project portfolio, service estimates and interactive demos', statusChip: 'Delivered' },
      { title: 'Blog publishing with Markdown and a content dashboard', statusChip: 'Delivered' },
      { title: 'Consultation booking and a staff inbox for enquiries', statusChip: 'Delivered' },
      { title: 'Separate sign-in and file permissions for staff and clients', statusChip: 'Delivered' },
      { title: 'Private workspaces for milestones, tasks and budgets', statusChip: 'Delivered' },
      { title: 'Project discussions and comments on individual tasks', statusChip: 'Delivered' },
    ],
    planned: [
      'Production cloud object storage migration for shared client deliverables (currently using local filesystem storage)',
      'Transactional email delivery via SMTP/SendGrid for automated booking receipts and milestone notifications',
      'Live payment gateway activation for interactive demo checkouts (currently simulated)',
    ],
    technologies: [
      'React',
      'Tailwind CSS',
      'FastAPI',
      'MongoDB',
      'Pydantic v2',
      'JWT Authentication', 'Vercel', 'Render'
    ],
    decisions: 'JWT authentication identifies the signed-in user. Project-level permissions then determine which files, tasks and conversations that person can access.',
    results: 'I deployed the site on Vercel and Render. I checked 18 pages on desktop and four on mobile for layout issues and tested enquiry delivery to the staff inbox.',
    role: 'I built the searchable portfolio, service estimates, consultation forms and staff inbox. I also created separate workspaces for the team and its clients.',
    source: 'https://github.com/mani1715/Metechq',
    live: "https://frontend-iota-mauve-57.vercel.app/",
    ...gallery([
      { src: '/projects/metechq/metechq-desktop.webp', format: 'desktop', caption: 'Agency homepage', alt: 'Metechq homepage with a bronze arch illustration and consultation links' },
      { src: '/projects/metechq/metechq-mobile.webp', format: 'mobile', caption: 'Mobile agency site', alt: 'Metechq introduction and project links on a phone' },
      { src: '/projects/metechq/portfolio-desktop.webp', format: 'desktop', caption: 'Project search', alt: 'Metechq project search with category filters and examples of food and photography sites' },
      { src: '/projects/metechq/contact-mobile.webp', format: 'mobile', caption: 'Client enquiries', alt: 'Mobile contact page with the beginning of the client enquiry form' },
    ])
  },
  {
    slug: 'studio-website',
    name: 'Metechq for studios',
    shortName: 'Metechq for studios',
    category: 'Photography websites',
    summary: 'A collection of 13 live website designs that photographers can compare, shortlist and use to request a quote.',
    contribution: 'I published 13 photography website designs with live previews and built a shortlist that photographers can download to request a quote.',
    highlights: ['JavaScript', 'Node.js', 'SQLite', 'Sharp'],
    color: '#30272b',
    ink: '#f5c7b2',
    status: 'Published',
    overview: 'Wedding photographers and product studios tell very different stories with their images. I built a collection where photographers can browse by speciality, explore a full website and share the designs they like when requesting a quote.',
    audience: 'Photographers choosing a portfolio design and studio teams managing photo collections.',
    workflows: [
      { title: 'Filter designs by photography category', statusChip: 'Published' },
      { title: 'Open a working website preview for each design', statusChip: 'Published' },
      { title: 'Save and download a shortlist to request a quote', statusChip: 'Published' },
      { title: 'Organise photo collections and publish galleries from a separate dashboard', statusChip: 'Built' },
    ],
    technologies: ['JavaScript', 'HTML', 'CSS', 'Node.js', 'SQLite', 'Sharp', 'Vercel'],
    decisions: 'I kept the design catalogue separate from the studio dashboard. Photographers can explore the public designs while studio teams organise galleries. I used Sharp to generate WebP thumbnails for the photo collections.',
    results: 'I published 13 designs with live previews on Vercel. Photographers can download their favourites as a single shortlist and use it as a brief for a quote.',
    role: 'I built the catalogue, live previews and shortlist download. I also developed the studio dashboard for managing photos and publishing galleries.',
    source: 'https://github.com/mani1715/studio-website',
    live: 'https://studio-website-orcin-five.vercel.app/',
    ...gallery([
      { src: '/projects/studio-website/designs-desktop.webp', format: 'desktop', caption: 'Photography collection', alt: 'Photography website gallery showing the Maison and Nocturne designs side by side' },
      { src: '/projects/studio-website/studio-mobile.webp', format: 'mobile', caption: 'Mobile catalogue', alt: 'Photography website designs and a shortlist control on mobile' },
      { src: '/projects/studio-website/nocturne-desktop.webp', format: 'desktop', caption: 'Nocturne preview', alt: 'Nocturne photography website with a sports car on a coastal road at sunset' },
      { src: '/projects/studio-website/maison-mobile.webp', format: 'mobile', caption: 'Maison preview', alt: 'Maison mobile wedding photography design with a couple in a gondola in Venice' },
    ])
  },
  {
    slug: 'interior-designer',
    name: 'Interior Designer Platform',
    shortName: 'Interior Design',
    category: 'Own product',
    summary: 'A searchable studio directory with room-by-room portfolios and a prototype for previewing cabinet colours.',
    contribution: 'I built studio search and reviews, separated studio records with database permissions and prototyped a cabinet colour editor.',
    highlights: ['Next.js', 'Java', 'Spring Boot', 'PostgreSQL'],
    color: '#39332c',
    ink: '#e4cdb3',
    status: 'In development',
    overview: 'Homeowners can explore projects by room, compare studio work and read client reviews. A prototype editor lets them try different colours for the upper and lower doors of a wardrobe.',
    audience: 'Interior designers presenting their work and homeowners choosing finishes or looking for a studio.',
    workflows: [
      { title: 'Studio search using full-text and trigram indexes, plus client reviews', statusChip: 'Implemented' },
      { title: 'Colour prompts split into upper and lower cabinet edits', statusChip: 'Prototype' },
      { title: 'Responsive project galleries and studio portfolios', statusChip: 'Delivered' },
      { title: 'Room showcases for wardrobes, kitchens, TV units and pooja units', statusChip: 'Delivered' },
      { title: 'Finish specifications and material palettes', statusChip: 'Delivered' },
      { title: 'Client enquiries and consultation requests for studios', statusChip: 'Delivered' }
    ],
    technologies: ['Next.js', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL', 'Flyway', 'GitHub Actions'],
    decisions: 'PostgreSQL full-text search and trigram indexes support discovery. Row-level security separates studio records, and Flyway tracks schema changes. The colour editor splits a two-colour prompt into separate steps for the upper and lower doors.',
    results: 'I automated checks with GitHub Actions. In local testing, 737 backend tests and 427 frontend tests passed. The cabinet editor remains a prototype.',
    role: 'I built studio search and reviews, isolated studio records with PostgreSQL row-level security and prototyped a cabinet colour editor.',
    source: 'https://github.com/mani1715/Interior',
    live: null,
    ...gallery([
      { src: '/projects/interior-designer/02-desktop.png', format: 'desktop', caption: 'Modular kitchens', alt: 'Élégance kitchen showcase with navy cabinetry and warm stone counters' },
      { src: '/projects/interior-designer/library-mobile.png', format: 'mobile', caption: 'Project discovery', alt: 'Élégance project library with a living room photograph and search field' },
      { src: '/projects/interior-designer/wardrobe-editor.png', format: 'desktop', caption: 'Wardrobe editor · local prototype', alt: 'Colour editor previewing white upper doors and sage lower doors on a sample wardrobe' },
      { src: '/projects/interior-designer/05-mobile.png', format: 'mobile', caption: 'Pooja units', alt: 'Mobile interior showcase with a pale timber pooja unit' },
    ])
  }
];
