export const landingFallback = {
  brand: 'Kisan Sahayak',
  nav: ['Features', 'Marketplace', 'Intelligence', 'Weather', 'About'],
  hero: {
    chips: ['10,000+ Farmers', '500+ Sellers', '₹20cr+ Transactions'],
    title: 'Empowering Farmers with Smart Agriculture Technology',
    description:
      'AI-powered farming, real-time mandi prices, transport, labour, and marketplace intelligence — all in one platform.',
    primaryCta: 'Get Started',
    secondaryCta: 'Download App',
    banner: {
      label: 'LIVE MANDI PRICE',
      crop: 'Wheat',
      price: '₹2,125/Qtl',
      change: '+2.4%'
    }
  },
  modulesTitle: 'Precision Farming Modules',
  modulesDescription:
    'Engineered to give you total control over your agricultural lifecycle with cutting-edge AI and real-time data.',
  modules: [
    {
      title: 'AI Assistant',
      description: 'Personalized advisory based on your soil type, weather patterns, and crop history.',
      linkText: 'Learn more'
    },
    {
      title: 'Mandi Intelligence',
      description: 'Daily price tracking, historical graphs, and future price predictions for 150+ commodities.',
      highlight: true,
      tags: ['Live Updates', 'Data Prediction']
    },
    {
      title: 'Weather Intelligence',
      description: 'Hyper-local 7-day forecast with precipitation alerts for your specific village coordinates.'
    },
    {
      title: 'Agri-Marketplace',
      description: 'Buy seeds, fertilizers, and equipment directly from verified manufacturers at wholesale rates.'
    },
    {
      title: 'Logistics & Transport',
      description: 'Book trucks and mini-vans to transport your harvest to the mandi with real-time tracking.'
    }
  ],
  stepsTitle: 'Getting Started is Simple',
  stepsDescription:
    'We designed our platform to be accessible for everyone, regardless of technical expertise.',
  steps: [
    {
      number: '01',
      title: 'Create Profile',
      description: 'Add your farm location, soil type, and preferred crops to tailor the experience.'
    },
    {
      number: '02',
      title: 'Get AI Insights',
      description: 'Receive instant recommendations on what to plant and how to manage pests based on satellite data.'
    },
    {
      number: '03',
      title: 'Maximize Profits',
      description: 'Track mandi prices daily and sell your produce at the peak price using our logistics network.'
    }
  ],
  trustTitle: 'Trusted by the Backbone of our Nation',
  trustQuote:
    'Since I started using Kisan Sahayak, my harvest yield increased by 22% and I saved over ₹15,000 in transport costs last season alone.',
  trustAuthor: {
    name: 'Rajesh Kumar',
    role: 'Lead Farmer, Haryana Cluster'
  },
  stats: [
    { label: 'Farmer Satisfaction Rate', value: '98%' },
    { label: 'AI Support Available', value: '24/7' },
    { label: 'Avg. Savings per Acre', value: '₹1.2k' },
    { label: 'Mandi Locations', value: '150+' }
  ],
  footer: {
    summary:
      'Digital precision for traditional wisdom. Empowering the global agricultural community with modern tools.',
    platformLinks: ['Intelligence', 'Marketplace', 'Transport', 'Mandi Prices'],
    supportLinks: ['Farmer Support', 'Privacy Policy', 'Terms of Service', 'Partner with Us']
  }
};

export const roleCards = [
  { role: 'farmer', title: 'Farmer', icon: '🚜', description: 'Grow your farm with AI insights, real-time mandi prices, and smart tools.' },
  { role: 'partner', title: 'Partner', icon: '🤝', description: 'Collaborate as a logistics provider, labour contractor, or agricultural expert.', locked: true },
  { role: 'buyer', title: 'Buyer', icon: '🛒', description: 'Source high-quality produce directly from farmers with transparent pricing.', locked: true }
];

export const dashboardMenus = [
  { key: 'dashboard', label: 'Dashboard', icon: '📊' },
  { key: 'ai', label: 'AI Assistant', icon: '🤖' },
  { key: 'mandi', label: 'Mandi Prices', icon: '₹' },
  { key: 'weather', label: 'Weather Intelligence', icon: '☁️' },
  { key: 'marketplace', label: 'Marketplace', icon: '🛒' },
  { key: 'transport', label: 'Transport', icon: '🚚' },
  { key: 'labour', label: 'Labour', icon: '👥' },
  { key: 'wallet', label: 'Wallet', icon: '💳' }
];
