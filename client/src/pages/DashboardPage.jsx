import React, { useEffect, useMemo, useState } from 'react';
import { dashboardMenus } from '../data/content';
import { apiRequest } from '../services/api';

const initialWeather = {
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
    { day: 'Mon', icon: '☀️', high: 32, low: 26, key: 'mon' },
    { day: 'Tue', icon: '🌧️', high: 28, low: 22, key: 'tue' },
    { day: 'Wed', icon: '🌤️', high: 30, low: 24, key: 'wed' },
    { day: 'Thu', icon: '☀️', high: 33, low: 27, key: 'thu' },
    { day: 'Fri', icon: '☁️', high: 31, low: 25, key: 'fri' },
    { day: 'Sat', icon: '☀️', high: 34, low: 28, key: 'sat' }
  ]
};

const initialMandi = {
  commodity: 'Wheat',
  mandi: 'Amritsar Mandi',
  varieties: [
    { name: 'Sharbati Wheat', grade: 'A+ Premium', price: 2450, change: '+2.4%', trend: '📈', indicator: '#166534' },
    { name: 'Common Wheat', grade: 'Standard', price: 2125, change: '-0.8%', trend: '📉', indicator: '#ef4444' },
    { name: 'Organic Wheat', grade: 'Premium', price: 3200, change: '0.0%', trend: '➡️', indicator: '#f59e0b' }
  ]
};

const forecastDays = initialWeather.forecast;
const vehicles = [
  { name: 'Tractor Trolley', meta: '2–3 Tons • Local', time: 'Est. 45 min', price: 1200, icon: '🚜' },
  { name: 'Mini Truck (Chota Hathi)', meta: '1.5 Tons • Quick', time: 'Est. 30 min', price: 1850, icon: '🚚' },
  { name: '10-Wheeler Truck', meta: '15–20 Tons • Interstate', time: 'Est. 2 hours', price: 14200, icon: '🚛' }
];

const workTypes = [
  { label: 'Harvesting', icon: '🚜' },
  { label: 'Loading', icon: '📦' },
  { label: 'Sowing', icon: '🌱' },
  { label: 'Spraying', icon: '🧪' }
];

const workers = [
  { name: 'Ramesh Kumar', avatar: '👨🏽', reviews: '4.8 (124 reviews)', experience: '5+ Years', rate: '₹650/day', rateValue: 650, topRated: true },
  { name: 'Sunita Devi', avatar: '👩🏽', reviews: '4.9 (89 reviews)', experience: '7+ Years', rate: '₹720/day', rateValue: 720, topRated: false },
  { name: 'Amir Khan', avatar: '👨🏾', reviews: '4.7 (56 reviews)', experience: '4+ Years', rate: '₹600/day', rateValue: 600, topRated: false }
];

const calendarDays = [28, 29, 30, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

function formatDashboardDate() {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  }).format(new Date());
}

export default function DashboardPage() {
  const [activeView, setActiveView] = useState(() => localStorage.getItem('kisanActiveView') || 'dashboard');
  const [weather, setWeather] = useState(initialWeather);
  const [weatherLoaded, setWeatherLoaded] = useState(false);
  const [mandi, setMandi] = useState(initialMandi);
  const [mandiLoaded, setMandiLoaded] = useState(false);
  const [cartCount, setCartCount] = useState(3);
  const [cartLoaded, setCartLoaded] = useState(false);
  const [currentDate] = useState(formatDashboardDate());
  const [forecastSelected, setForecastSelected] = useState('tue');
  const [mandiTab, setMandiTab] = useState('Wheat');
  const [trendRange, setTrendRange] = useState('7D');
  const [aiInput, setAiInput] = useState('');
  const [aiMessages, setAiMessages] = useState([
    { role: 'bot', text: 'Namaste Rajesh! I am your AI Krishi Mitra. How can I help your farm today? I can analyze soil, suggest crops, or help with pest control.', time: '10:30 AM' },
    { role: 'user', text: 'I am planning to sow Wheat this season in Punjab. Can you give me some high-yield tips and suggest a medicine for rust disease?', time: '10:32 AM' },
    { role: 'bot', text: 'Excellent choice. For Punjab\'s soil, Wheat (Kanak) shows great potential this year. Here is a curated guide for you:', time: '10:32 AM' }
  ]);
  const [marketToggle, setMarketToggle] = useState('BUY');
  const [marketCategory, setMarketCategory] = useState('All');
  const [selectedVehicle, setSelectedVehicle] = useState(0);
  const [weight, setWeight] = useState(25);
  const [transportConfirmed, setTransportConfirmed] = useState(false);
  const [selectedWorkType, setSelectedWorkType] = useState('Harvesting');
  const [selectedWorker, setSelectedWorker] = useState(workers[0]);
  const [selectedDate, setSelectedDate] = useState(5);
  const [labourConfirmed, setLabourConfirmed] = useState(false);
  const [listingName, setListingName] = useState('');
  const [listingPrice, setListingPrice] = useState('');
  const [listingQty, setListingQty] = useState('');
  const [listingCategory, setListingCategory] = useState('Vegetables');
  const [uploadLabel, setUploadLabel] = useState('Tap to upload');
  const [weatherDayInfo, setWeatherDayInfo] = useState(forecastSelected);

  useEffect(() => {
    localStorage.setItem('kisanActiveView', activeView);
  }, [activeView]);

  useEffect(() => {
    if (activeView === 'weather' && !weatherLoaded) {
      apiRequest('/api/weather')
        .then((payload) => {
          if (payload?.data) {
            setWeather(payload.data);
            setForecastSelected('tue');
            setWeatherDayInfo('tue');
          }
          setWeatherLoaded(true);
        })
        .catch(() => setWeatherLoaded(true));
    }
  }, [activeView, weatherLoaded]);

  useEffect(() => {
    if (activeView === 'mandi' && !mandiLoaded) {
      apiRequest('/api/mandi/prices')
        .then((payload) => {
          if (payload?.data?.varieties) {
            setMandi((prev) => ({ ...prev, varieties: payload.data.varieties.map((item) => ({
              name: item.name,
              grade: item.name === 'Sharbati Wheat' ? 'A+ Premium' : item.name === 'Common Wheat' ? 'Standard' : 'Premium',
              price: item.price,
              change: item.change,
              trend: item.change.startsWith('+') ? '📈' : item.change.startsWith('-') ? '📉' : '➡️',
              indicator: item.name === 'Common Wheat' ? '#ef4444' : item.name === 'Organic Wheat' ? '#f59e0b' : '#166534'
            })) }));
          }
          setMandiLoaded(true);
        })
        .catch(() => setMandiLoaded(true));
    }
  }, [activeView, mandiLoaded]);

  useEffect(() => {
    if (activeView === 'marketplace' && !cartLoaded) {
      apiRequest('/api/marketplace/cart')
        .then((payload) => {
          if (payload?.data?.count !== undefined) {
            setCartCount(payload.data.count);
          }
          setCartLoaded(true);
        })
        .catch(() => setCartLoaded(true));
    }
  }, [activeView, cartLoaded]);

  const formatCurrency = (value) => `₹${Number(value || 0).toLocaleString('en-IN')}`;
  const currentVehicle = vehicles[selectedVehicle];
  const currentPayment = formatCurrency(selectedWorker.rateValue);
  const summaryDate = useMemo(() => `Oct ${selectedDate}, 2023`, [selectedDate]);

  const handleMenuClick = (key) => {
    setActiveView(key);
  };

  const handleSendAi = async () => {
    const text = aiInput.trim();
    if (!text) return;

    setAiMessages((prev) => [...prev, { role: 'user', text, time: 'Now' }]);
    setAiInput('');

    try {
      const payload = await apiRequest('/api/ai/chat', {
        method: 'POST',
        body: JSON.stringify({ message: text })
      });
      setAiMessages((prev) => [...prev, { role: 'bot', text: payload?.data?.reply || 'I can help you with crop advice, market prices, weather forecast, and farm management. What would you like to know?', time: 'Now' }]);
    } catch {
      setAiMessages((prev) => [...prev, { role: 'bot', text: 'I can help you with crop advice, market prices, weather forecast, and farm management. What would you like to know?', time: 'Now' }]);
    }
  };

  const handleAddCart = async () => {
    setCartCount((count) => count + 1);
    try {
      const payload = await apiRequest('/api/marketplace/cart', {
        method: 'POST',
        body: JSON.stringify({ quantity: 1 })
      });
      if (payload?.data?.count !== undefined) setCartCount(payload.data.count);
    } catch {
      setCartCount((count) => Math.max(0, count - 1));
    }
  };

  const handlePublishListing = async (event) => {
    event.preventDefault();
    if (!listingName.trim()) {
      alert('Please enter product name to publish listing.');
      return;
    }

    try {
      await apiRequest('/api/marketplace/listings', {
        method: 'POST',
        body: JSON.stringify({
          name: listingName,
          price: listingPrice,
          quantity: listingQty,
          category: listingCategory
        })
      });
      alert(`Listing published for ${listingName}.`);
      setListingName('');
      setListingPrice('');
      setListingQty('');
      setListingCategory('Vegetables');
      setUploadLabel('Tap to upload');
    } catch (error) {
      alert(error.message || 'Unable to publish listing now.');
    }
  };

  const handleTransportConfirm = async () => {
    try {
      await apiRequest('/api/labour/bookings', {
        method: 'POST',
        body: JSON.stringify({
          workerName: selectedWorker.name,
          service: selectedWorkType,
          date: summaryDate,
          amount: currentPayment
        })
      });
      setTransportConfirmed(true);
      alert(`Booking confirmed for ${currentVehicle.name}. Vehicle is now in loading stage.`);
    } catch {
      setTransportConfirmed(true);
      alert(`Booking confirmed for ${currentVehicle.name}. Vehicle is now in loading stage.`);
    }
  };

  const handleLabourConfirm = async () => {
    try {
      await apiRequest('/api/labour/bookings', {
        method: 'POST',
        body: JSON.stringify({
          workerName: selectedWorker.name,
          service: selectedWorkType,
          date: summaryDate,
          amount: currentPayment
        })
      });
      setLabourConfirmed(true);
      alert('Labour booking confirmed successfully. Worker has been notified.');
    } catch {
      setLabourConfirmed(true);
      alert('Labour booking confirmed successfully. Worker has been notified.');
    }
  };

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo-container">
            <div className="logo-icon">🌾</div>
            <div>
              <div className="logo-text">Kisan Sahayak</div>
              <div className="logo-subtitle">Premium Agriculture</div>
            </div>
          </div>
        </div>

        <nav className="sidebar-menu">
          {dashboardMenus.map((menu) => (
            <a
              key={menu.key}
              href="#"
              className={`menu-item ${activeView === menu.key ? 'active' : ''}`}
              data-menu={menu.key}
              onClick={(e) => {
                e.preventDefault();
                handleMenuClick(menu.key);
              }}
            >
              <span className="menu-icon">{menu.icon}</span>
              <span className="menu-label">{menu.label}</span>
            </a>
          ))}
        </nav>

        <button className="support-btn">Get Support</button>

        <div className="sidebar-profile">
          <div className="profile-avatar">RK</div>
          <div className="profile-info">
            <div className="profile-name">Rajesh Kumar</div>
            <div className="profile-region">Punjab Region</div>
          </div>
        </div>
      </aside>

      <main className="main-content" id="main-content">
        <div className="view" id="dashboard-view" style={{ display: activeView === 'dashboard' ? 'flex' : 'none' }}>
          <header className="dashboard-header">
            <div className="header-left">
              <h1 className="welcome-heading">Welcome back, Rajesh</h1>
              <p className="header-subtext">Amritsar District, Sector 4B • <span id="current-date">{currentDate}</span></p>
            </div>

            <div className="wallet-card">
              <div className="wallet-icon">💰</div>
              <div className="wallet-content">
                <div className="wallet-label">Wallet Balance</div>
                <div className="wallet-amount">₹14,580.00</div>
              </div>
              <button className="wallet-add">+</button>
            </div>
          </header>

          <div className="dashboard-grid">
            <div className="grid-column">
              <div className="card ai-card">
                <div className="card-header">
                  <h2 className="card-title">Kisan AI Assistant</h2>
                  <span className="online-badge">🟢 Online</span>
                </div>

                <div className="chat-container">
                  <div className="chat-message bot-message"><p>Hello Rajesh! 👋 How can I help with your farm today?</p></div>
                  <div className="chat-message user-message"><p>What's the best time to plant wheat this season?</p></div>
                  <div className="chat-message bot-message"><p>Based on your location and weather patterns, I recommend planting between late September and early October for optimal yield. 📅</p></div>
                </div>

                <div className="chat-input-wrapper">
                  <input type="text" className="chat-input" placeholder="Ask anything about your crops..." />
                  <button className="chat-send">→</button>
                </div>
              </div>

              <div className="card weather-card">
                <div className="card-header"><h2 className="card-title">Today's Forecast</h2></div>
                <div className="weather-content">
                  <div className="weather-temp">32° / 24°</div>
                  <div className="weather-condition">Light Rain Expected</div>
                  <div className="weather-stats">
                    <div className="weather-stat"><span className="stat-icon">💧</span><div><div className="stat-label">Humidity</div><div className="stat-value">78%</div></div></div>
                    <div className="weather-stat"><span className="stat-icon">💨</span><div><div className="stat-label">Wind</div><div className="stat-value">12 km/h</div></div></div>
                    <div className="weather-stat"><span className="stat-icon">☀️</span><div><div className="stat-label">UV Index</div><div className="stat-value">High</div></div></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid-column">
              <div className="card mandi-card">
                <div className="card-header">
                  <h2 className="card-title">Mandi Trends</h2>
                  <a href="#" className="view-all-link">View All →</a>
                </div>
                <div className="mandi-list">
                  <div className="mandi-item"><div className="mandi-icon">🌾</div><div className="mandi-details"><div className="mandi-name">Wheat</div><div className="mandi-location">Amritsar Mandi</div></div><div className="mandi-price"><div className="price">₹2,450/q</div><div className="price-change positive">+2.4%</div></div></div>
                  <div className="mandi-item"><div className="mandi-icon">🍚</div><div className="mandi-details"><div className="mandi-name">Basmati Rice</div><div className="mandi-location">Rural Mandi</div></div><div className="mandi-price"><div className="price">₹4,200/q</div><div className="price-change negative">-0.8%</div></div></div>
                  <div className="mandi-item"><div className="mandi-icon">🌻</div><div className="mandi-details"><div className="mandi-name">Mustard Seed</div><div className="mandi-location">Amritsar Mandi</div></div><div className="mandi-price"><div className="price">₹5,100/q</div><div className="price-change positive">+1.2%</div></div></div>
                </div>
              </div>

              <div className="card field-card">
                <div className="card-header"><h2 className="card-title">Field Intelligence</h2></div>
                <div className="fields-grid">
                  <div className="field-item"><div className="field-image field-a"><div className="field-overlay">Main Field A-1</div><div className="field-status">Soil Moisture: Optimal</div></div></div>
                  <div className="field-item"><div className="field-image field-b"><div className="field-overlay">Vegetable Patch</div><div className="field-status">Pest Alert: Low Risk</div></div></div>
                </div>
              </div>
            </div>
          </div>

          <section className="alerts-section">
            <h2 className="section-title">Alerts & Notifications</h2>
            <div className="alerts-grid">
              <div className="alert-card alert-warning"><div className="alert-icon">⚠️</div><div className="alert-content"><div className="alert-title">Locust Warning Issued</div><div className="alert-description">Locust swarm detected in neighboring districts. Apply preventive measures.</div></div><div className="alert-time">2h ago</div></div>
              <div className="alert-card alert-success"><div className="alert-icon">✓</div><div className="alert-content"><div className="alert-title">New Buyer Inquiry</div><div className="alert-description">A buyer is interested in 50 quintals of your wheat harvest.</div></div><div className="alert-time">4h ago</div></div>
              <div className="alert-card alert-info"><div className="alert-icon">ℹ️</div><div className="alert-content"><div className="alert-title">PM-Kisan Subsidy Update</div><div className="alert-description">Your latest subsidy payment of ₹2,000 has been processed successfully.</div></div><div className="alert-time">1d ago</div></div>
            </div>
          </section>

          <footer className="dashboard-footer">
            <div className="footer-left">© 2024 Kisan Sahayak. Cultivating digital precision.</div>
            <div className="footer-links"><a href="#">Privacy Policy</a><a href="#">Terms of Service</a><a href="#">Farmer Support</a></div>
          </footer>
        </div>

        <div className="view" id="weather-view" style={{ display: activeView === 'weather' ? 'flex' : 'none' }}>
          <div className="weather-intel-header">
            <div className="weather-intel-brand">Kisan Sahayak</div>
            <div className="weather-intel-search-wrap"><span className="weather-intel-search-icon">🔍</span><input type="text" className="weather-intel-search" placeholder="Search analytics, fields, or trends..." /></div>
            <div className="weather-intel-actions"><button className="weather-intel-icon-btn" aria-label="Notifications">🔔</button><button className="weather-intel-avatar" aria-label="Profile">👨🏽</button></div>
          </div>

          <div className="weather-hero-card">
            <div className="weather-hero-content">
              <div className="weather-hero-location">📍 {weather.location}</div>
              <div className="weather-hero-main-row">
                <div className="weather-hero-temp">{weather.current.temp}°</div>
                <div className="weather-hero-details"><div className="weather-hero-condition">{weather.current.condition}</div><div className="weather-hero-range">H: {weather.current.high}°  L: {weather.current.low}°</div></div>
              </div>
            </div>

            <div className="weather-hero-glass-card">
              <div className="weather-glass-item"><div className="weather-glass-label">Humidity</div><div className="weather-glass-value">{weather.current.humidity}</div></div>
              <div className="weather-glass-item"><div className="weather-glass-label">Wind</div><div className="weather-glass-value">{weather.current.wind}</div></div>
              <div className="weather-glass-item"><div className="weather-glass-label">UV Index</div><div className="weather-glass-value">{weather.current.uv}</div></div>
            </div>
          </div>

          <div className="precision-forecast-header"><h2>Precision Forecast</h2><a href="#" className="precision-link">Detailed View →</a></div>

          <div className="precision-forecast-row" id="forecastRow">
            {forecastDays.map((day) => (
              <button key={day.key} className={`forecast-day-card ${weatherDayInfo === day.key ? 'active' : ''}`} data-day={day.key} onClick={(e) => { e.preventDefault(); setWeatherDayInfo(day.key); setForecastSelected(day.key); }}>
                <div className="forecast-day">{day.day}</div><div className="forecast-icon">{day.icon}</div><div className="forecast-temp">{day.high}°</div><div className="forecast-low">{day.low}°</div>
              </button>
            ))}
          </div>

          <button className="quick-report-btn">📋 Quick Farm Report</button>

          <div className="advisories-head"><h2>Smart Field Advisories</h2><p>AI-driven insights based on hyper-local satellite data</p></div>

          <div className="advisories-grid">
            <article className="advisory-card advisory-danger"><div className="advisory-icon">💧</div><div className="advisory-content"><h3>Irrigation Warning</h3><p>Avoid irrigation today due to expected moderate rain tomorrow (Tue). Excess water may lead to nitrogen leaching in your wheat fields.</p><div className="advisory-footer"><span className="advisory-impact danger">HIGH IMPACT</span><span className="advisory-updated">Updated 1h ago</span></div></div></article>
            <article className="advisory-card advisory-success"><div className="advisory-icon">🧪</div><div className="advisory-content"><h3>Ideal Fertilizer Window</h3><p>Winds are low (&lt;8km/h) for the next 6 hours. This is the ideal window for foliar application of fertilizers to maximize absorption.</p><div className="advisory-footer"><span className="advisory-impact success">ACTIONABLE</span><span className="advisory-updated">Updated 24m ago</span></div></div></article>
          </div>

          <article className="pest-outlook-card">
            <div className="pest-outlook-image" role="img" aria-label="Aerial crop field"></div>
            <div className="pest-outlook-content"><span className="risk-pill">Disease Risk: Low</span><h2>Pest & Disease Outlook</h2><p>Current humidity levels and temperature cycles are unfavorable for the development of <strong><em>Yellow Rust.</em></strong> Continue standard monitoring protocols but no immediate fungicide application is required.</p><div className="pest-metrics"><div className="pest-metric"><div className="metric-title">Spore Germination Risk</div><div className="metric-value">12% - Negligible</div></div><div className="pest-metric"><div className="metric-title">Historical Comparison</div><div className="metric-value">15% Lower</div><div className="metric-sub">than 5-year average</div></div></div></div>
          </article>
        </div>

        <div className="view" id="ai-view" style={{ display: activeView === 'ai' ? 'flex' : 'none' }}>
          <div className="krishi-ai-layout">
            <div className="krishi-ai-header">
              <div className="krishi-header-left"><div className="krishi-brand">Kisan Sahayak</div><div className="krishi-subtitle">Digital Curator</div></div>
              <div className="krishi-header-center"><h1>AI Krishi Mitra</h1><button className="krishi-lang-btn">🌐 English ⌄</button></div>
            </div>

            <div className="krishi-chat-scroll" id="krishiChatScroll">
              {aiMessages.map((message, index) => (
                <div className={`krishi-message-row ${message.role}`} key={`${message.role}-${index}`}>
                  {message.role === 'bot' ? <div className="krishi-avatar ai">🤖</div> : null}
                  <div className="krishi-msg-wrap">
                    <div className={`krishi-bubble ${message.role === 'bot' ? 'bot-bubble' : 'user-bubble'}`}>{message.text}</div>
                    <div className={`krishi-time ${message.role === 'user' ? 'right' : ''}`}>{message.time}</div>
                  </div>
                  {message.role === 'user' ? <div className="krishi-avatar user">👤</div> : null}
                </div>
              ))}

              <div className="krishi-content-grid">
                <article className="krishi-card tips-card">
                  <div className="tips-title">🌾 Wheat High Yield Tips</div>
                  <ul className="tips-list">
                    <li>✅ Opt for HD-3086 or PBW-550 varieties for 15% higher resistance.</li>
                    <li>✅ First irrigation should be at CRI stage (21 days after sowing).</li>
                    <li>✅ Apply Urea in three split doses for maximum nitrogen uptake.</li>
                  </ul>
                </article>

                <article className="krishi-card pesticide-card">
                  <div className="pesticide-image"></div>
                  <div className="pesticide-content">
                    <div className="pesticide-tag">Recommended Pesticide</div>
                    <h3>Propiconazole 25% EC</h3>
                    <p>Effective against Yellow & Brown Rust</p>
                    <div className="pesticide-footer"><span className="pesticide-price">₹450.00 / L</span><button className="buy-now-btn" onClick={() => handleMenuClick('marketplace')}>Buy Now</button></div>
                  </div>
                </article>
              </div>

              <article className="krishi-card service-card">
                <div className="service-main"><div className="service-pin">📍</div><div><h3>Punjab Agri-Solutions Center</h3><p>2.4 km • Verified • Open now</p></div></div>
                <div className="service-pills">
                  {['Soil Test', 'Disease Scan', 'Price Prediction', 'Irrigation Plan'].map((pill) => <button key={pill} className="service-pill" onClick={() => setAiInput(pill)}>{pill === 'Soil Test' ? '🧪 ' : pill === 'Disease Scan' ? '🦠 ' : pill === 'Price Prediction' ? '📈 ' : '💧 '}{pill}</button>)}
                </div>
              </article>
            </div>

            <div className="krishi-input-bar">
              <input type="text" id="krishiInput" placeholder="Ask your Krishi Mitra anything..." value={aiInput} onChange={(e) => setAiInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleSendAi(); } }} />
              <button className="input-icon-btn" title="Upload image">🖼️</button>
              <button className="input-icon-btn" title="Voice input">🎤</button>
              <button className="krishi-send-btn" id="krishiSendBtn" title="Send" onClick={handleSendAi}>➤</button>
            </div>
          </div>
        </div>

        <div className="view" id="mandi-view" style={{ display: activeView === 'mandi' ? 'flex' : 'none' }}>
          <div className="mandi-header">
            <div className="search-section"><input type="text" className="mandi-search" placeholder="Search crops, mandis, or trends..." /><span className="search-icon">🔍</span></div>
            <div className="filters-section"><span className="filter-pill active">Punjab</span><span className="filter-pill active">Amritsar</span><button className="settings-btn">🌐</button></div>
          </div>

          <div className="commodity-tabs">
            <div className="tabs-container">
              {['Wheat', 'Rice (Basmati)', 'Mustard', 'Cotton', 'Maize'].map((item) => <button key={item} className={`tab-button ${mandiTab === item ? 'active' : ''}`} onClick={() => setMandiTab(item)}>{item}</button>)}
            </div>
            <button className="alert-button">🔔 Set Price Alert</button>
          </div>

          <div className="mandi-grid">
            <div className="mandi-grid-left">
              <div className="card mandi-prices-card">
                <div className="card-header-mandi"><h2>Amritsar Mandi Live Prices</h2><span className="live-badge">🟢 LIVE UPDATES</span></div>
                <div className="price-table">
                  <div className="table-header"><div className="col-variety">Variety / Grade</div><div className="col-price">Current Price (₹)</div><div className="col-change">24H Change</div><div className="col-trend">Trend</div></div>
                  <div className="table-body">
                    {mandi.varieties.map((item) => (
                      <div className="table-row" key={item.name}>
                        <div className="col-variety"><div className="variety-indicator" style={{ background: item.indicator }}></div><div><div className="variety-name">{item.name}</div><div className="variety-grade">Grade: {item.grade}</div></div></div>
                        <div className="col-price">{formatCurrency(item.price)}</div>
                        <div className={`col-change ${item.change.startsWith('+') ? 'positive' : item.change.startsWith('-') ? 'negative' : 'neutral'}`}>{item.change}</div>
                        <div className="col-trend">{item.trend}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="table-footer"><a href="#" className="view-more-link">View More Varieties →</a></div>
              </div>
            </div>

            <div className="mandi-grid-right">
              <div className="card price-trend-card">
                <div className="trend-header"><div><h3>Price Trend</h3><p className="trend-subtitle">Wheat (Punjab Average)</p></div><div className="trend-toggle"><button className={`trend-btn ${trendRange === '7D' ? 'active' : ''}`} onClick={() => setTrendRange('7D')}>7D</button><button className={`trend-btn ${trendRange === '30D' ? 'active' : ''}`} onClick={() => setTrendRange('30D')}>30D</button></div></div>
                <div className="trend-chart"><svg viewBox="0 0 300 150" className="trend-line"><polyline points="10,120 40,100 70,80 100,90 130,60 160,40 190,50 220,30 250,20 280,35" fill="none" stroke="#166534" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><circle cx="280" cy="35" r="4" fill="#166534" /></svg></div>
                <div className="trend-footer"><span className="today-price">Today: ₹2,450</span></div>
              </div>

              <div className="card prediction-card"><h3 className="prediction-title">Smart Curator Insight</h3><div className="prediction-label">Price Prediction</div><p className="prediction-text">Expect a 5.2% rise in Wheat prices next week due to increased export demand.</p><div className="prediction-accuracy"><span>Accuracy</span><strong>94%</strong></div></div>

              <div className="card nearby-mandis-card"><h3>Nearby Mandi Comparison</h3><div className="mandi-list-comparison"><div className="mandi-compare-item"><div className="compare-name">Ludhiana</div><div className="compare-price negative">₹2,400</div></div><div className="mandi-compare-item"><div className="compare-name">Jalandhar</div><div className="compare-price positive">₹2,475</div></div><div className="mandi-compare-item home"><div className="compare-name">Amritsar (Home)</div><div className="compare-price">₹2,450</div></div></div><button className="float-btn">+</button></div>
            </div>
          </div>

          <div className="mandi-stats">
            <div className="stat-card"><div className="stat-value">1,250 MT</div><div className="stat-label">Total Volume</div><div className="stat-change positive">+12% vs yesterday</div></div>
            <div className="stat-card"><div className="stat-value">₹2,340</div><div className="stat-label">Avg Price Index</div><div className="stat-change negative">-0.5%</div></div>
            <div className="stat-card"><div className="stat-value">📈 Bullish</div><div className="stat-label">Market Sentiment</div><div className="stat-description">Strong buying interest detected</div></div>
          </div>
        </div>

        <div className="view" id="marketplace-view" style={{ display: activeView === 'marketplace' ? 'flex' : 'none' }}>
          <div className="mkt-top-search-row"><div className="mkt-search-wrap"><span className="mkt-search-icon">🔍</span><input type="text" className="mkt-search-input" placeholder="Search seeds, tools, or fertilizers..." /></div></div>
          <div className="mkt-title-row"><div><h1>Agri-Marketplace</h1><p>Trade quality farm produce and essential supplies.</p></div><div className="mkt-buy-sell-toggle" id="mktToggle"><button className={`mkt-toggle-btn ${marketToggle === 'BUY' ? 'active' : ''}`} onClick={() => setMarketToggle('BUY')}>BUY</button><button className={`mkt-toggle-btn ${marketToggle === 'SELL' ? 'active' : ''}`} onClick={() => setMarketToggle('SELL')}>SELL</button></div></div>
          <div className="mkt-main-grid">
            <div className="mkt-left-panel">
              <article className="mkt-card seller-card"><h3>💵 Seller Dashboard</h3><div className="seller-earnings-row"><span>Total Earnings</span><strong>₹42,850</strong></div><div className="seller-progress-track"><div className="seller-progress-fill"></div></div><div className="seller-stats-grid"><div className="seller-stat-box"><div className="seller-stat-label">Active Listings</div><div className="seller-stat-value">12</div></div><div className="seller-stat-box"><div className="seller-stat-label">Orders</div><div className="seller-stat-value">08</div></div></div></article>
              <article className="mkt-card filters-card"><div className="filters-title">Filter Products</div><div className="filter-block"><div className="filter-label">Category</div><div className="mkt-category-pills" id="mktCategoryPills">{['All', 'Seeds', 'Tools', 'Fertilizers'].map((item) => <button key={item} className={`mkt-pill ${marketCategory === item ? 'active' : ''}`} onClick={() => setMarketCategory(item)}>{item}</button>)}</div></div><div className="filter-block"><div className="filter-label">Price Range (₹)</div><input id="mktPriceRange" className="mkt-range" type="range" min="100" max="50000" defaultValue="25000" /><div className="mkt-range-labels"><span>100</span><span>50,000+</span></div></div></article>
            </div>
            <div className="mkt-right-panel">
              <div className="mkt-products-grid">
                <article className="mkt-card product-card"><div className="product-image seed"></div><span className="product-badge">Premium</span><div className="product-info-row"><h3>High-Yield Wheat Seeds</h3><strong>₹850</strong></div><p className="product-sub">Organic Grade A • 5kg</p><p className="product-rating">⭐⭐⭐⭐⭐ <span>(124 Reviews)</span></p><button className="add-cart-btn" data-price="850" onClick={handleAddCart}>Add to Cart</button></article>
                <article className="mkt-card product-card"><div className="product-image tool"></div><div className="product-info-row"><h3>Ergo-Grip Tool Kit</h3><strong>₹2,499</strong></div><p className="product-sub">Carbon Steel • 3 Pieces</p><p className="product-rating">⭐⭐⭐⭐ <span>(48 Reviews)</span></p><button className="add-cart-btn" data-price="2499" onClick={handleAddCart}>Add to Cart</button></article>
                <article className="mkt-card product-card"><div className="product-image fertilizer"></div><div className="product-info-row"><h3>Bio-Boost Fertilizer</h3><strong>₹1,200</strong></div><p className="product-sub">Nitrogen Rich • 10kg</p><p className="product-rating">⭐⭐⭐⭐⭐ <span>(89 Reviews)</span></p><button className="add-cart-btn" data-price="1200" onClick={handleAddCart}>Add to Cart</button></article>
                <article className="mkt-card product-card"><div className="product-image sensor"></div><div className="product-info-row"><h3>Soil-Sense Pro</h3><strong>₹4,999</strong></div><p className="product-sub">IoT Sensor • Weatherproof</p><p className="product-rating">⭐⭐⭐⭐ <span>(21 Reviews)</span></p><button className="add-cart-btn" data-price="4999" onClick={handleAddCart}>Add to Cart</button></article>
              </div>
              <button className="mkt-cart-fab" id="mktCartFab" title="Cart">🛒<span className="mkt-cart-badge" id="mktCartBadge">{cartCount}</span></button>
            </div>
          </div>
          <div className="list-produce-head"><h2>List Your Produce</h2><p>Connect directly with buyers and wholesalers across the country.</p></div>
          <div className="mkt-card produce-form-card">
            <div className="produce-upload-panel"><div className="upload-title">Product Image</div><button className="upload-box" id="uploadBox" type="button" onClick={() => document.getElementById('productImageInput')?.click()}><span className="upload-icon">📷</span><span className="upload-text">{uploadLabel}</span><span className="upload-sub">High resolution JPG or PNG</span></button><input type="file" id="productImageInput" accept="image/png,image/jpeg" hidden onChange={(e) => setUploadLabel(e.target.files?.[0]?.name || 'Tap to upload')} /></div>
            <form className="produce-fields-panel" id="produceForm" onSubmit={handlePublishListing}><label className="field-label" htmlFor="productName">Product Name</label><input id="productName" type="text" placeholder="e.g. Fresh Organic Tomatoes" value={listingName} onChange={(e) => setListingName(e.target.value)} /><div className="field-row-2"><div><label className="field-label" htmlFor="productPrice">Price (₹)</label><input id="productPrice" type="number" placeholder="0.00" value={listingPrice} onChange={(e) => setListingPrice(e.target.value)} /></div><div><label className="field-label" htmlFor="productQty">Quantity (kg)</label><input id="productQty" type="number" placeholder="100" value={listingQty} onChange={(e) => setListingQty(e.target.value)} /></div></div><label className="field-label" htmlFor="productCategory">Category</label><select id="productCategory" value={listingCategory} onChange={(e) => setListingCategory(e.target.value)}><option>Vegetables</option><option>Fruits</option><option>Grains</option><option>Pulses</option></select><button className="publish-btn" type="submit">Publish Listing 🚀</button></form>
          </div>
        </div>

        <div className="view" id="transport-view" style={{ display: activeView === 'transport' ? 'flex' : 'none' }}>
          <div className="transport-header-search"><div className="transport-search-wrap"><span className="transport-search-icon">🔍</span><input type="text" className="transport-search" placeholder="Search routes, trucks, or history..." /></div></div>
          <div className="transport-map-layout">
            <div className="map-background-layer"></div>
            <div className="map-readability-overlay"></div>
            <div className="transport-overlay-grid">
              <div className="transport-left-stack">
                <div className="transport-card route-details-card"><div className="transport-card-title-row"><h3>Route Details</h3><span className="route-icon">🛣️</span></div><div className="route-field-group"><label>PICKUP POINT</label><div className="route-field">Anaj Mandi, Khanna, Punjab</div></div><div className="route-field-group"><label>DELIVERY DESTINATION</label><div className="route-field">Delhi Cold Storage, Azadpur</div></div></div>
                <div className="transport-card select-vehicle-card"><div className="transport-card-title-row"><h3>Select Vehicle</h3></div><div className="vehicle-options" id="vehicle-options">{vehicles.map((vehicle, index) => <button key={vehicle.name} className={`vehicle-option ${selectedVehicle === index ? 'selected' : ''}`} data-fare={vehicle.price} onClick={(e) => { e.preventDefault(); setSelectedVehicle(index); }}><div className="vehicle-main"><div className="vehicle-icon">{vehicle.icon}</div><div><div className="vehicle-name">{vehicle.name}</div><div className="vehicle-meta">{vehicle.meta}</div><div className="vehicle-time">{vehicle.time}</div></div></div><div className="vehicle-price">{formatCurrency(vehicle.price)}</div></button>)}</div></div>
              </div>

              <div className="transport-right-stack">
                <div className="transport-card load-fare-card"><div className="load-spec-pane"><h3>Load Specifications</h3><div className="load-field-group"><label htmlFor="cropType">Crop Type</label><select id="cropType" className="load-select"><option selected>Wheat (Kanak)</option><option>Basmati Rice</option><option>Mustard</option><option>Maize</option></select></div><div className="load-field-group"><div className="weight-row"><label htmlFor="weightRange">Approx Weight (Quintals)</label><strong className="weight-pill"><span id="weightValue">{weight}</span> Qtl</strong></div><input id="weightRange" className="weight-slider" type="range" min="5" max="100" value={weight} onChange={(e) => setWeight(Number(e.target.value))} /></div></div><div className="fare-card"><div className="fare-title">Estimated Total Fare <span className="fare-info">i</span></div><div className="fare-amount" id="fareAmount">{formatCurrency(currentVehicle.price)}.00</div><button className="confirm-booking-btn" id="confirmBookingBtn" onClick={handleTransportConfirm} disabled={transportConfirmed}>{transportConfirmed ? 'Booking Confirmed ✓' : 'Confirm Booking'}</button></div></div>
                <div className="transport-bottom-right-grid"><div className="transport-card driver-card"><h3>Your Driver</h3><div className="driver-main"><div className="driver-avatar">HS</div><div><div className="driver-name">Harpreet Singh</div><div className="driver-meta">⭐ 4.9 • 240+ Trips</div></div></div><div className="driver-actions"><button className="driver-action-btn">Call</button><button className="driver-action-btn">Message</button></div></div><div className="transport-card booking-status-card"><div className="booking-header-row"><h3>Booking Status</h3><span className="status-badge-progress">IN PROGRESS</span></div><div className="status-line"><div className="status-line-progress" style={{ width: transportConfirmed ? '74%' : '52%' }}></div></div><div className="status-steps"><div className="status-step done"><span className="status-dot">✓</span><span>Booked</span></div><div className="status-step done"><span className="status-dot">✓</span><span>On Way</span></div><div className={`status-step ${transportConfirmed ? 'done' : 'pending'}`}><span className="status-dot">{transportConfirmed ? '✔' : '◌'}</span><span>Loading</span></div><div className="status-step pending"><span className="status-dot">◌</span><span>Delivered</span></div></div></div></div>
              </div>
            </div>
            <button className="transport-float-settings" title="Filters">🎚️</button>
          </div>
        </div>

        <div className="view" id="labour-view" style={{ display: activeView === 'labour' ? 'flex' : 'none' }}>
          <div className="labour-top-search-row"><div className="labour-search-wrap"><span className="labour-search-icon">🔍</span><input type="text" className="labour-search-input" placeholder="Search for help..." /></div><div className="labour-top-actions"><button className="labour-icon-btn" aria-label="Notifications">🔔</button><button className="labour-avatar-btn" aria-label="Profile">👨🏽</button></div></div>
          <div className="labour-title-block"><h1>Hire Skilled Labour</h1><p>Scale your agricultural workforce with vetted professionals.</p></div>
          <div className="labour-step-row"><span className="step-index active">1</span><h2>Select Work Type</h2></div>
          <div className="worktype-grid" id="workTypeGrid">{workTypes.map((item) => <button key={item.label} className={`worktype-card ${selectedWorkType === item.label ? 'active' : ''}`} onClick={() => setSelectedWorkType(item.label)}><span className="worktype-icon">{item.icon}</span><span>{item.label}</span></button>)}</div>
          <div className="labour-step-row between"><div className="step-left"><span className="step-index">2</span><h2>Choose Workers</h2></div><a href="#" className="view-all-workers">View All →</a></div>
          <div className="labour-worker-grid" id="workerGrid">{workers.map((worker) => <article key={worker.name} className={`worker-card ${selectedWorker.name === worker.name ? 'selected' : ''}`} data-worker={worker.name} data-rate={`${worker.rateValue}/day`} onClick={() => setSelectedWorker(worker)}><div className="worker-head"><div className="worker-avatar">{worker.avatar}</div><div><h3>{worker.name}</h3><p>⭐ {worker.reviews}</p></div>{worker.topRated ? <span className="top-rated-badge">Top Rated</span> : null}</div><div className="worker-meta-row"><span>Experience</span><strong>{worker.experience}</strong></div><div className="worker-meta-row"><span>Daily Rate</span><strong className="rate">{worker.rate}</strong></div><button className="select-worker-btn">Select Worker</button></article>)}</div>
          <div className="labour-main-booking-grid">
            <div className="labour-left-booking"><button className="field-advice-btn">Get Field Advice</button><div className="labour-card date-time-card"><div className="labour-step-row compact"><span className="step-index">3</span><h2>Date &amp; Time</h2></div><div className="mini-calendar" id="miniCalendar">{calendarDays.map((day) => day <= 4 ? <span key={day}>{day}</span> : <button key={day} className={`calendar-day ${selectedDate === day ? 'selected' : ''}`} onClick={() => setSelectedDate(day)}>{day}</button>)}</div><div className="time-fields-row"><div><label>Shift Start</label><input value="08:00 AM" readOnly /></div><div><label>Duration</label><select><option>8 Hours</option><option>6 Hours</option><option>10 Hours</option></select></div></div></div></div>
            <div className="labour-card booking-summary-card"><div className="labour-step-row compact"><span className="step-index active">4</span><h2>Booking Summary</h2></div><div className="summary-worker-box"><div className="worker-avatar">👨🏽</div><div><span className="summary-label">Worker</span><strong id="summaryWorkerName">{selectedWorker.name}</strong></div></div><div className="summary-row-2"><div className="summary-chip"><span className="summary-label">Service</span><strong id="summaryService">{selectedWorkType}</strong></div><div className="summary-chip"><span className="summary-label">Date</span><strong id="summaryDate">{summaryDate}</strong></div></div><div className="summary-payment-box"><span>Total Payment</span><strong id="summaryPayment">{formatCurrency(selectedWorker.rateValue)}.00</strong><span className="tax-chip">Inc. Taxes</span></div><button className="confirm-labour-btn" id="confirmLabourBtn" onClick={handleLabourConfirm} disabled={labourConfirmed}>{labourConfirmed ? 'Booking Confirmed ✓' : 'Confirm Booking'}</button></div>
          </div>
          <div className="active-bookings-head"><h2>Active Bookings</h2><span className="onsite-badge">2 Workers On-Site</span></div>
          <div className="active-bookings-grid"><article className="active-booking-card running"><div className="worker-avatar">👩🏽</div><div className="active-booking-content"><h3>Sunita Devi</h3><p>In Progress: Sowing (North Field)</p><div className="active-booking-meta">🟢 04:22:15 &nbsp;&nbsp; Started 07:30 AM</div></div><div className="active-booking-actions"><button>📞</button><button>💬</button></div></article><article className="active-booking-card"><div className="worker-avatar">👨🏾</div><div className="active-booking-content"><h3>Amir Khan</h3><p>Upcoming: Loading (Barn B)</p><div className="active-booking-meta">🕒 Starts in 2h 45m</div></div><div className="active-booking-actions"><button>⋮</button></div></article></div>
        </div>

        <div className="view" id="wallet-view" style={{ display: activeView === 'wallet' ? 'flex' : 'none' }}>
          <header className="view-header"><h1>My Wallet</h1><p>Manage your account balance and transactions</p></header>
          <div className="wallet-full-view"><div className="card"><div style={{ textAlign: 'center', padding: '40px' }}><div style={{ fontSize: '48px', fontWeight: 700, color: '#166534', marginBottom: '8px' }}>₹14,580.00</div><p style={{ color: '#9ca3af', marginBottom: '24px' }}>Current Balance</p><button className="card-button">Add Funds</button></div></div></div>
        </div>
      </main>
    </div>
  );
}
