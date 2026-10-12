export const business = {
  name: 'MAPA Marketing',
  email: 'hello@example.com',
  phone: '+1 (000) 000-0000',
  phoneHref: 'tel:+10000000000',
  canonical: 'https://example.com',
  webhookUrl: '', // Add a secure server endpoint here. Never expose private keys.
};

export const services = [
  { name: 'Starter Website', price: '$499', fit: 'New local businesses ready to establish a credible online presence.', featured: false, features: ['Up to 3 focused pages', 'Mobile-first responsive design', 'Contact and quote form', 'Foundational on-page SEO'] },
  { name: 'Business Website', price: '$999', fit: 'Growing companies that need room to explain services and win trust.', featured: true, features: ['Up to 7 strategic pages', 'Conversion-focused page structure', 'Service and project sections', 'Analytics-ready setup'] },
  { name: 'Local SEO Website', price: '$1,799', fit: 'Service businesses building a scalable foundation for local search.', featured: false, features: ['Location-focused architecture', 'Technical SEO foundation', 'Service-area content system', 'Schema and performance setup'] },
];

export type ProjectCategory = 'roofing' | 'cleaning' | 'landscaping' | 'other';
export const projects = [
  { name: 'Your Roofing Project', industry: 'Roofing & Construction', category: 'roofing', description: 'Replace this card with a real client website, project summary, and verified live link.', tech: ['Astro', 'SEO'], image: '/images/roofing.avif', liveUrl: null, detailsUrl: null, placeholder: true },
  { name: 'Your Cleaning Project', industry: 'Cleaning Services', category: 'cleaning', description: 'A clearly labeled portfolio placeholder ready for your real screenshot and details.', tech: ['Responsive UI', 'Forms'], image: '/images/cleaning.avif', liveUrl: null, detailsUrl: null, placeholder: true },
  { name: 'ALBY Tree Service LLC', industry: 'Tree Services', category: 'landscaping', description: 'A service-focused website for a West Georgia tree care company, presenting tree removal, trimming, stump grinding, service areas, and 24/7 emergency response.', tech: ['Astro', 'Local SEO', 'Conversion Tracking'], image: '/images/alby-tree-service.avif', liveUrl: 'https://albytreeservicellc.com/', detailsUrl: null, placeholder: false },
  { name: 'MAPA Business & Financial Services', industry: 'Professional & Financial Services', category: 'other', description: 'A bilingual website for a Newark, New Jersey business offering notary, ITIN, tax, translation, and administrative services to its local community.', tech: ['Astro', 'Bilingual UX', 'Local SEO'], image: '/images/marilyn-mapa-business.webp', liveUrl: 'https://marilynmapabusiness.com/', detailsUrl: null, placeholder: false },
  { name: 'Enterprises Capital LLC', industry: 'Financial & Professional Services', category: 'other', description: 'A multilingual website for a New Jersey firm providing financial guidance, insurance, notary services, immigration document support, and retirement planning.', tech: ['Astro', 'Multilingual UX', 'Technical SEO'], image: '/images/enterprises-capital.avif', liveUrl: 'https://enterprisescapitalservices.com/', detailsUrl: null, placeholder: false },
  { name: 'Audicont Consulting', industry: 'Accounting & Tax Services', category: 'other', description: 'A bilingual website for a Newark accounting firm offering tax preparation, bookkeeping, payroll, business formation, notary, and ITIN services.', tech: ['Astro', 'Bilingual UX', 'Conversion Forms'], image: '/images/audicont-consulting.webp', liveUrl: 'https://audicontconsulting.com/', detailsUrl: null, placeholder: false },
  { name: "Florita's Delicias Latinas", industry: 'Restaurant & Food Service', category: 'other', description: 'A bilingual website for an Ecuadorian restaurant and food truck, featuring online ordering, delivery areas, catering, menus, and location-specific customer journeys.', tech: ['Astro', 'Online Ordering', 'Local SEO'], image: '/images/floritas-delicias-latinas.avif', liveUrl: 'https://floritasdeliciaslatinas.com/', detailsUrl: null, placeholder: false },
  { name: 'Suma Kawsay', industry: 'Artisan E-Commerce', category: 'other', description: 'A bilingual product experience for handmade Saraguro beadwork, featuring a browsable catalog, regional pricing, favorites, detailed product stories, and an AR try-on feature.', tech: ['Astro', 'E-Commerce UX', 'Interactive AR'], image: '/images/sumak-kawsay.webp', liveUrl: 'https://sumakawsay.store/', detailsUrl: null, placeholder: false },
  { name: 'El Trigal Bakery', industry: 'Bakery & Catering', category: 'other', description: 'A bilingual website for an Ecuadorian bakery in Orange, New Jersey, featuring its product catalog, custom cakes, catering, and direct ordering through delivery platforms and WhatsApp.', tech: ['Astro', 'Bilingual UX', 'Ordering Integrations'], image: '/images/el-trigal-bakery.avif', liveUrl: 'https://eltrigalbakery.com/', detailsUrl: null, placeholder: false },
  { name: 'Sasha Store', industry: 'Affiliate E-Commerce', category: 'other', description: 'A bilingual product recommendation storefront for U.S. shoppers, featuring curated Amazon finds across beauty, fitness, home, health, and office categories with transparent reviews and direct affiliate links.', tech: ['Astro', 'Bilingual UX', 'Affiliate Integrations'], image: '/images/sasha-store.avif', liveUrl: 'https://sashasteele.shop/', detailsUrl: null, placeholder: false },
] as const;
