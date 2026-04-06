const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

const landingContent = {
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
      description:
        'Personalized advisory based on your soil type, weather patterns, and crop history.',
      linkText: 'Learn more'
    },
    {
      title: 'Mandi Intelligence',
      description:
        'Daily price tracking, historical graphs, and future price predictions for 150+ commodities.',
      highlight: true,
      tags: ['Live Updates', 'Data Prediction']
    },
    {
      title: 'Weather Intelligence',
      description:
        'Hyper-local 7-day forecast with precipitation alerts for your specific village coordinates.'
    },
    {
      title: 'Agri-Marketplace',
      description:
        'Buy seeds, fertilizers, and equipment directly from verified manufacturers at wholesale rates.'
    },
    {
      title: 'Logistics & Transport',
      description:
        'Book trucks and mini-vans to transport your harvest to the mandi with real-time tracking.'
    }
  ],
  stepsTitle: 'Getting Started is Simple',
  stepsDescription:
    'We designed our platform to be accessible for everyone, regardless of technical expertise.',
  steps: [
    {
      number: '01',
      title: 'Create Profile',
      description:
        'Add your farm location, soil type, and preferred crops to tailor the experience.'
    },
    {
      number: '02',
      title: 'Get AI Insights',
      description:
        'Receive instant recommendations on what to plant and how to manage pests based on satellite data.'
    },
    {
      number: '03',
      title: 'Maximize Profits',
      description:
        'Track mandi prices daily and sell your produce at the peak price using our logistics network.'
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

app.use(express.json());

const clientDistPath = path.join(__dirname, 'client', 'dist');
const clientDistIndexPath = path.join(clientDistPath, 'index.html');

app.use(express.static(clientDistPath));
app.use(express.static(path.join(__dirname, 'public')));

const runtimeStore = {
  cartCount: 3,
  listings: [],
  labourBookings: []
};

app.get('/api/content', (req, res) => {
  res.json({
    success: true,
    data: landingContent
  });
});

app.post('/api/contact', (req, res) => {
  const { name, phone, message } = req.body;

  if (!name || !phone) {
    return res.status(400).json({
      success: false,
      message: 'Please share your name and phone number.'
    });
  }

  return res.json({
    success: true,
    message: `Thanks ${name.trim()}! We received your request and will connect soon.`,
    received: {
      name,
      phone,
      message: message || ''
    }
  });
});

app.post('/api/auth/send-otp', (req, res) => {
  const { phone, state, district } = req.body;

  if (!phone || !state || !district) {
    return res.status(400).json({
      success: false,
      message: 'Phone, state, and district are required.'
    });
  }

  if (phone.length !== 10) {
    return res.status(400).json({
      success: false,
      message: 'Phone number must be 10 digits.'
    });
  }

  return res.json({
    success: true,
    message: `OTP sent to +91${phone}`,
    phone
  });
});

app.post('/api/auth/verify-otp', (req, res) => {
  const { phone, otp, state, district } = req.body;

  if (!phone || !otp) {
    return res.status(400).json({
      success: false,
      message: 'Phone and OTP are required.'
    });
  }

  // Mock validation: accept any 6-digit OTP
  if (otp.length !== 6) {
    return res.status(400).json({
      success: false,
      message: 'Invalid OTP format.'
    });
  }

  return res.json({
    success: true,
    message: 'Login successful',
    user: {
      phone,
      state,
      district,
      isNewUser: Math.random() > 0.5
    }
  });
});

app.get('/api/weather', (req, res) => {
  return res.json({
    success: true,
    data: {
      location: 'Amritsar District, Sector 4B',
      current: {
        temp: 32,
        high: 34,
        low: 26,
        condition: 'Clear Skies',
        humidity: '42%',
        wind: '12 km/h',
        uv: '6 High'
      },
      forecast: [
        { day: 'mon', high: 32, low: 26, icon: '☀️' },
        { day: 'tue', high: 28, low: 22, icon: '🌧️' },
        { day: 'wed', high: 30, low: 24, icon: '🌤️' },
        { day: 'thu', high: 33, low: 27, icon: '☀️' },
        { day: 'fri', high: 31, low: 25, icon: '☁️' },
        { day: 'sat', high: 34, low: 28, icon: '☀️' }
      ]
    }
  });
});

app.get('/api/mandi/prices', (req, res) => {
  return res.json({
    success: true,
    data: {
      commodity: 'Wheat',
      mandi: 'Amritsar Mandi',
      updatedAt: new Date().toISOString(),
      varieties: [
        { name: 'Sharbati Wheat', price: 2450, change: '+2.4%' },
        { name: 'Common Wheat', price: 2125, change: '-0.8%' },
        { name: 'Organic Wheat', price: 3200, change: '0.0%' }
      ]
    }
  });
});

app.post('/api/ai/chat', (req, res) => {
  const { message } = req.body;

  if (!message || !String(message).trim()) {
    return res.status(400).json({
      success: false,
      message: 'Message is required.'
    });
  }

  const text = String(message).toLowerCase();
  let reply =
    'I can help with crop planning, mandi trends, irrigation, and pest management. Tell me your crop and district.';

  if (text.includes('weather') || text.includes('rain')) {
    reply = 'Rain probability is moderate in the next 24 hours. Keep drainage channels clear and delay spraying.';
  } else if (text.includes('wheat') || text.includes('planting')) {
    reply = 'For Punjab wheat, maintain timely first irrigation at CRI stage and use split nitrogen dosing for stronger yields.';
  } else if (text.includes('price') || text.includes('mandi')) {
    reply = 'Current trend indicates stable-to-bullish movement this week. Monitor export demand for better selling windows.';
  } else if (text.includes('pest') || text.includes('rust')) {
    reply = 'For rust-risk conditions, maintain field scouting and apply fungicide only when threshold signs are observed.';
  }

  return res.json({
    success: true,
    data: {
      reply,
      timestamp: new Date().toISOString()
    }
  });
});

app.get('/api/marketplace/cart', (req, res) => {
  return res.json({
    success: true,
    data: {
      count: runtimeStore.cartCount
    }
  });
});

app.post('/api/marketplace/cart', (req, res) => {
  const { quantity = 1 } = req.body;
  const qty = Number(quantity);

  if (Number.isNaN(qty) || qty <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Quantity must be a positive number.'
    });
  }

  runtimeStore.cartCount += qty;

  return res.json({
    success: true,
    data: {
      count: runtimeStore.cartCount
    }
  });
});

app.post('/api/marketplace/listings', (req, res) => {
  const { name, price, quantity, category } = req.body;

  if (!name || !String(name).trim()) {
    return res.status(400).json({
      success: false,
      message: 'Product name is required.'
    });
  }

  const listing = {
    id: `LST-${Date.now()}`,
    name: String(name).trim(),
    price: Number(price || 0),
    quantity: Number(quantity || 0),
    category: category || 'Unknown',
    createdAt: new Date().toISOString()
  };

  runtimeStore.listings.push(listing);

  return res.json({
    success: true,
    data: listing,
    message: 'Listing published successfully.'
  });
});

app.post('/api/labour/bookings', (req, res) => {
  const { workerName, service, date, amount } = req.body;

  if (!workerName || !service || !date) {
    return res.status(400).json({
      success: false,
      message: 'Worker, service, and date are required.'
    });
  }

  const booking = {
    id: `LAB-${Date.now()}`,
    workerName,
    service,
    date,
    amount: amount || '₹0.00',
    status: 'confirmed',
    createdAt: new Date().toISOString()
  };

  runtimeStore.labourBookings.push(booking);

  return res.json({
    success: true,
    data: booking,
    message: 'Labour booking confirmed.'
  });
});

app.get('/auth', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'auth.html'));
});

app.get('/role-select', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'role-select.html'));
});

app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ success: false, message: 'API endpoint not found' });
  }

  if (fs.existsSync(clientDistIndexPath)) {
    return res.sendFile(clientDistIndexPath);
  }

  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Kisan Sahayak app running at http://localhost:${PORT}`);
});
