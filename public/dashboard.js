class DashboardManager {
  constructor() {
    this.menuItems = document.querySelectorAll('.menu-item');
    this.views = document.querySelectorAll('.view');
    this.mainContent = document.getElementById('main-content');
    this.walletAdd = document.querySelector('.wallet-add');
    this.activeViewKey = 'kisanActiveView';
    this.cachedData = {
      weatherLoaded: false,
      mandiLoaded: false,
      cartLoaded: false
    };

    this.setupEventListeners();
    this.updateDateTime();
    this.restoreActiveView();
  }

  setupEventListeners() {
    // Menu items
    this.menuItems.forEach((item) => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        this.handleMenuClick(item);
      });
    });

    // Wallet add
    if (this.walletAdd) {
      this.walletAdd.addEventListener('click', () => this.handleWalletAdd());
    }
  }

  handleMenuClick(item) {
    // Remove active from all items
    this.menuItems.forEach((m) => m.classList.remove('active'));
    // Add active to clicked item
    item.classList.add('active');

    const menuName = item.dataset.menu;
    this.showView(menuName);
  }

  restoreActiveView() {
    const savedView = localStorage.getItem(this.activeViewKey);
    if (!savedView) {
      return;
    }

    const menuItem = Array.from(this.menuItems).find((item) => item.dataset.menu === savedView);
    if (!menuItem) {
      return;
    }

    this.menuItems.forEach((m) => m.classList.remove('active'));
    menuItem.classList.add('active');
    this.showView(savedView);
  }

  showView(viewName) {
    // Hide all views
    this.views.forEach((view) => {
      view.style.display = 'none';
    });

    // Show selected view
    const viewId = `${viewName}-view`;
    const selectedView = document.getElementById(viewId);
    if (selectedView) {
      selectedView.style.display = 'flex';
      localStorage.setItem(this.activeViewKey, viewName);
      
      // Setup chat handler if it's the AI view
      if (viewName === 'ai') {
        this.setupKrishiAIHandlers();
      }

      // Setup mandi handlers if it's the mandi view
      if (viewName === 'mandi') {
        this.setupMandiHandlers();
      }

      // Setup transport handlers if it's the transport view
      if (viewName === 'transport') {
        this.setupTransportHandlers();
      }

      // Setup weather handlers if it's the weather view
      if (viewName === 'weather') {
        this.setupWeatherHandlers();
      }

      // Setup marketplace handlers if it's the marketplace view
      if (viewName === 'marketplace') {
        this.setupMarketplaceHandlers();
      }

      // Setup labour handlers if it's the labour view
      if (viewName === 'labour') {
        this.setupLabourHandlers();
      }

      // Setup wallet handlers if it's the wallet view
      if (viewName === 'wallet') {
        this.setupWalletHandlers();
      }

      if (viewName === 'mandi') {
        this.fetchMandiData();
      }

      if (viewName === 'weather') {
        this.fetchWeatherData();
      }

      if (viewName === 'marketplace') {
        this.fetchCartCount();
      }
    }

    // Scroll to top
    this.mainContent.scrollTop = 0;
  }

  setupMandiHandlers() {
        if (this.mainContent.dataset.mandiBound === 'true') {
          return;
        }

        this.mainContent.dataset.mandiBound = 'true';

    // Tab button functionality
    const tabButtons = this.mainContent.querySelectorAll('.tab-button');
    tabButtons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        tabButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    // Alert button
    const alertBtn = this.mainContent.querySelector('.alert-button');
    if (alertBtn) {
      alertBtn.addEventListener('click', () => {
        alert('Price Alert feature coming soon!');
      });
    }

    // Float button in nearby mandis
    const floatBtn = this.mainContent.querySelector('.float-btn');
    if (floatBtn) {
      floatBtn.addEventListener('click', () => {
        alert('Add more mandis to compare');
      });
    }

    // Trend toggle buttons
    const trendBtns = this.mainContent.querySelectorAll('.trend-btn');
    trendBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        trendBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  }

  setupTransportHandlers() {
    if (this.mainContent.dataset.transportBound === 'true') {
      return;
    }

    this.mainContent.dataset.transportBound = 'true';

    const vehicleOptions = this.mainContent.querySelectorAll('.vehicle-option');
    const fareAmount = this.mainContent.querySelector('#fareAmount');
    const weightRange = this.mainContent.querySelector('#weightRange');
    const weightValue = this.mainContent.querySelector('#weightValue');
    const confirmBookingBtn = this.mainContent.querySelector('#confirmBookingBtn');
    const floatSettings = this.mainContent.querySelector('.transport-float-settings');
    const statusLineProgress = this.mainContent.querySelector('.status-line-progress');
    const statusSteps = this.mainContent.querySelectorAll('.status-step');

    vehicleOptions.forEach((option) => {
      option.addEventListener('click', (e) => {
        e.preventDefault();
        vehicleOptions.forEach((opt) => opt.classList.remove('selected'));
        option.classList.add('selected');

        const fare = Number(option.dataset.fare || 0);
        if (fareAmount) {
          fareAmount.textContent = `₹${fare.toLocaleString('en-IN')}.00`;
        }
      });
    });

    if (weightRange && weightValue) {
      weightRange.addEventListener('input', () => {
        weightValue.textContent = weightRange.value;
      });
    }

    if (confirmBookingBtn) {
      confirmBookingBtn.addEventListener('click', () => {
        const selectedVehicle = this.mainContent.querySelector('.vehicle-option.selected .vehicle-name');
        const selectedName = selectedVehicle ? selectedVehicle.textContent : 'Selected Vehicle';
        confirmBookingBtn.textContent = 'Booking Confirmed ✓';
        confirmBookingBtn.disabled = true;

        if (statusLineProgress) {
          statusLineProgress.style.width = '74%';
        }

        if (statusSteps.length >= 3) {
          statusSteps[2].classList.remove('pending');
          statusSteps[2].classList.add('done');
          const stepDot = statusSteps[2].querySelector('.status-dot');
          if (stepDot) {
            stepDot.textContent = '✔';
          }
        }

        alert(`Booking confirmed for ${selectedName}. Vehicle is now in loading stage.`);
      });
    }

    if (floatSettings) {
      floatSettings.addEventListener('click', () => {
        alert('Transport filters and route preferences coming soon.');
      });
    }
  }

  setupWeatherHandlers() {
    if (this.mainContent.dataset.weatherBound === 'true') {
      return;
    }

    this.mainContent.dataset.weatherBound = 'true';

    const dayCards = this.mainContent.querySelectorAll('.forecast-day-card');
    if (!dayCards.length) {
      return;
    }

    dayCards.forEach((card) => {
      card.addEventListener('click', (e) => {
        e.preventDefault();
        dayCards.forEach((item) => item.classList.remove('active'));
        card.classList.add('active');
      });
    });
  }

  setupKrishiAIHandlers() {
    if (this.mainContent.dataset.krishiBound === 'true') {
      return;
    }

    this.mainContent.dataset.krishiBound = 'true';

    const input = this.mainContent.querySelector('#krishiInput');
    const sendBtn = this.mainContent.querySelector('#krishiSendBtn');
    const chatScroll = this.mainContent.querySelector('#krishiChatScroll');
    const servicePills = this.mainContent.querySelectorAll('.service-pill');
    const buyNowBtn = this.mainContent.querySelector('.buy-now-btn');

    const sendKrishiMessage = () => {
      if (!input || !chatScroll) return;

      const text = input.value.trim();
      if (!text) return;

      const userRow = document.createElement('div');
      userRow.className = 'krishi-message-row user';
      userRow.innerHTML = `
        <div class="krishi-msg-wrap">
          <div class="krishi-bubble user-bubble">${this.escapeHtml(text)}</div>
          <div class="krishi-time right">Now</div>
        </div>
        <div class="krishi-avatar user">👤</div>
      `;

      chatScroll.appendChild(userRow);
      input.value = '';
      chatScroll.scrollTop = chatScroll.scrollHeight;

      setTimeout(async () => {
        const reply = await this.fetchAIReply(text);
        const botRow = document.createElement('div');
        botRow.className = 'krishi-message-row bot';
        botRow.innerHTML = `
          <div class="krishi-avatar ai">🤖</div>
          <div class="krishi-msg-wrap">
            <div class="krishi-bubble bot-bubble">${reply}</div>
            <div class="krishi-time">Now</div>
          </div>
        `;
        chatScroll.appendChild(botRow);
        chatScroll.scrollTop = chatScroll.scrollHeight;
      }, 650);
    };

    if (sendBtn) {
      sendBtn.addEventListener('click', sendKrishiMessage);
    }

    if (input) {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          sendKrishiMessage();
        }
      });
    }

    servicePills.forEach((pill) => {
      pill.addEventListener('click', () => {
        if (!input) return;
        input.value = pill.textContent.trim();
        input.focus();
      });
    });

    if (buyNowBtn) {
      buyNowBtn.addEventListener('click', () => {
        const marketplaceMenu = document.querySelector('.menu-item[data-menu="marketplace"]');
        if (marketplaceMenu) {
          this.handleMenuClick(marketplaceMenu);
          return;
        }
        this.showView('marketplace');
      });
    }
  }

  setupMarketplaceHandlers() {
    if (this.mainContent.dataset.marketplaceBound === 'true') {
      return;
    }

    this.mainContent.dataset.marketplaceBound = 'true';

    const toggleBtns = this.mainContent.querySelectorAll('.mkt-toggle-btn');
    const pills = this.mainContent.querySelectorAll('.mkt-pill');
    const addCartBtns = this.mainContent.querySelectorAll('.add-cart-btn');
    const cartBadge = this.mainContent.querySelector('#mktCartBadge');
    const cartFab = this.mainContent.querySelector('#mktCartFab');
    const uploadBox = this.mainContent.querySelector('#uploadBox');
    const fileInput = this.mainContent.querySelector('#productImageInput');
    const uploadText = this.mainContent.querySelector('.upload-text');
    const produceForm = this.mainContent.querySelector('#produceForm');

    toggleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        toggleBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        pills.forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
      });
    });

    addCartBtns.forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!cartBadge) return;
        const current = Number(cartBadge.textContent || '0');
        cartBadge.textContent = String(current + 1);
        btn.textContent = 'Added ✓';

        try {
          const payload = await this.apiRequest('/api/marketplace/cart', {
            method: 'POST',
            body: JSON.stringify({ quantity: 1 })
          });

          if (payload && payload.data && typeof payload.data.count !== 'undefined') {
            cartBadge.textContent = String(payload.data.count);
          }
        } catch (error) {
          cartBadge.textContent = String(current);
          alert(error.message || 'Unable to update cart right now.');
        }

        setTimeout(() => {
          btn.textContent = 'Add to Cart';
        }, 900);
      });
    });

    if (cartFab) {
      cartFab.addEventListener('click', () => {
        alert('Opening cart summary...');
      });
    }

    if (uploadBox && fileInput) {
      uploadBox.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', () => {
        const file = fileInput.files && fileInput.files[0];
        if (file && uploadText) {
          uploadText.textContent = file.name;
        }
      });
    }

    if (produceForm) {
      produceForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const nameInput = this.mainContent.querySelector('#productName');
        const priceInput = this.mainContent.querySelector('#productPrice');
        const qtyInput = this.mainContent.querySelector('#productQty');
        const categoryInput = this.mainContent.querySelector('#productCategory');
        const name = nameInput ? nameInput.value.trim() : '';
        if (!name) {
          alert('Please enter product name to publish listing.');
          return;
        }

        try {
          await this.apiRequest('/api/marketplace/listings', {
            method: 'POST',
            body: JSON.stringify({
              name,
              price: priceInput ? priceInput.value : 0,
              quantity: qtyInput ? qtyInput.value : 0,
              category: categoryInput ? categoryInput.value : ''
            })
          });

          alert(`Listing published for ${name}.`);
          produceForm.reset();
          if (uploadText) {
            uploadText.textContent = 'Tap to upload';
          }
        } catch (error) {
          alert(error.message || 'Unable to publish listing now.');
        }
      });
    }
  }

  setupLabourHandlers() {
    if (this.mainContent.dataset.labourBound === 'true') {
      return;
    }

    this.mainContent.dataset.labourBound = 'true';

    const workTypeCards = this.mainContent.querySelectorAll('.worktype-card');
    const workerCards = this.mainContent.querySelectorAll('.worker-card');
    const calendarDays = this.mainContent.querySelectorAll('.calendar-day');
    const summaryService = this.mainContent.querySelector('#summaryService');
    const summaryWorkerName = this.mainContent.querySelector('#summaryWorkerName');
    const summaryPayment = this.mainContent.querySelector('#summaryPayment');
    const summaryDate = this.mainContent.querySelector('#summaryDate');
    const confirmLabourBtn = this.mainContent.querySelector('#confirmLabourBtn');

    workTypeCards.forEach((card) => {
      card.addEventListener('click', () => {
        workTypeCards.forEach((item) => item.classList.remove('active'));
        card.classList.add('active');
        if (summaryService) {
          summaryService.textContent = card.textContent.trim();
        }
      });
    });

    workerCards.forEach((card) => {
      card.addEventListener('click', () => {
        workerCards.forEach((item) => item.classList.remove('selected'));
        card.classList.add('selected');

        const name = card.dataset.worker || 'Ramesh Kumar';
        const rate = card.dataset.rate || '650/day';
        const numericRate = rate.split('/')[0];

        if (summaryWorkerName) {
          summaryWorkerName.textContent = name;
        }
        if (summaryPayment) {
          summaryPayment.textContent = `₹${numericRate.replace('₹', '')}.00`;
        }
      });
    });

    calendarDays.forEach((day) => {
      day.addEventListener('click', () => {
        calendarDays.forEach((item) => item.classList.remove('selected'));
        day.classList.add('selected');
        if (summaryDate) {
          summaryDate.textContent = `Oct ${day.textContent.trim()}, 2023`;
        }
      });
    });

    if (confirmLabourBtn) {
      confirmLabourBtn.addEventListener('click', async () => {
        try {
          await this.apiRequest('/api/labour/bookings', {
            method: 'POST',
            body: JSON.stringify({
              workerName: summaryWorkerName ? summaryWorkerName.textContent.trim() : 'Ramesh Kumar',
              service: summaryService ? summaryService.textContent.trim() : 'Harvesting',
              date: summaryDate ? summaryDate.textContent.trim() : 'Oct 15, 2023',
              amount: summaryPayment ? summaryPayment.textContent.trim() : '₹650.00'
            })
          });

          confirmLabourBtn.textContent = 'Booking Confirmed ✓';
          confirmLabourBtn.disabled = true;
          alert('Labour booking confirmed successfully. Worker has been notified.');
        } catch (error) {
          alert(error.message || 'Unable to confirm labour booking right now.');
        }
      });
    }
  }

  setupWalletHandlers() {
    if (this.mainContent.dataset.walletBound === 'true') {
      return;
    }

    this.mainContent.dataset.walletBound = 'true';

    const walletViewButton = this.mainContent.querySelector('#wallet-view .card-button');
    if (walletViewButton) {
      walletViewButton.addEventListener('click', () => this.handleWalletAdd());
    }
  }

  async fetchWeatherData() {
    if (this.cachedData.weatherLoaded) {
      return;
    }

    try {
      const payload = await this.apiRequest('/api/weather');
      const current = payload && payload.data ? payload.data.current : null;

      if (current) {
        const tempEl = this.mainContent.querySelector('.weather-hero-temp');
        const conditionEl = this.mainContent.querySelector('.weather-hero-condition');
        const rangeEl = this.mainContent.querySelector('.weather-hero-range');
        const humidityEl = this.mainContent.querySelector('.weather-glass-item:nth-child(1) .weather-glass-value');
        const windEl = this.mainContent.querySelector('.weather-glass-item:nth-child(2) .weather-glass-value');
        const uvEl = this.mainContent.querySelector('.weather-glass-item:nth-child(3) .weather-glass-value');

        if (tempEl) tempEl.textContent = `${current.temp}°`;
        if (conditionEl) conditionEl.textContent = current.condition;
        if (rangeEl) rangeEl.textContent = `H: ${current.high}°  L: ${current.low}°`;
        if (humidityEl) humidityEl.textContent = current.humidity;
        if (windEl) windEl.textContent = current.wind;
        if (uvEl) uvEl.textContent = current.uv;
      }

      this.cachedData.weatherLoaded = true;
    } catch (error) {
      // Silent fail to preserve UX without layout impact
    }
  }

  async fetchMandiData() {
    if (this.cachedData.mandiLoaded) {
      return;
    }

    try {
      const payload = await this.apiRequest('/api/mandi/prices');
      const data = payload && payload.data ? payload.data : null;

      if (data && Array.isArray(data.varieties)) {
        const tableRows = this.mainContent.querySelectorAll('#mandi-view .table-row');
        tableRows.forEach((row, index) => {
          const variety = data.varieties[index];
          if (!variety) return;

          const nameEl = row.querySelector('.variety-name');
          const priceEl = row.querySelector('.col-price');
          const changeEl = row.querySelector('.col-change');

          if (nameEl) nameEl.textContent = variety.name;
          if (priceEl) priceEl.textContent = `₹${Number(variety.price).toLocaleString('en-IN')}`;
          if (changeEl) {
            changeEl.textContent = variety.change;
            changeEl.classList.remove('positive', 'negative', 'neutral');
            if (String(variety.change).startsWith('+')) {
              changeEl.classList.add('positive');
            } else if (String(variety.change).startsWith('-')) {
              changeEl.classList.add('negative');
            } else {
              changeEl.classList.add('neutral');
            }
          }
        });
      }

      this.cachedData.mandiLoaded = true;
    } catch (error) {
      // Silent fail to preserve UX without layout impact
    }
  }

  async fetchCartCount() {
    if (this.cachedData.cartLoaded) {
      return;
    }

    try {
      const payload = await this.apiRequest('/api/marketplace/cart');
      const cartBadge = this.mainContent.querySelector('#mktCartBadge');
      const count = payload && payload.data ? payload.data.count : null;
      if (cartBadge && count !== null && typeof count !== 'undefined') {
        cartBadge.textContent = String(count);
      }
      this.cachedData.cartLoaded = true;
    } catch (error) {
      // Silent fail to preserve UX without layout impact
    }
  }

  async fetchAIReply(text) {
    try {
      const payload = await this.apiRequest('/api/ai/chat', {
        method: 'POST',
        body: JSON.stringify({ message: text })
      });
      return (payload && payload.data && payload.data.reply) || this.getBotResponse(text);
    } catch (error) {
      return this.getBotResponse(text);
    }
  }

  async apiRequest(url, options = {}) {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json'
      },
      ...options
    });

    const payload = await response.json().catch(() => ({}));

    if (!response.ok || payload.success === false) {
      throw new Error(payload.message || 'Request failed');
    }

    return payload;
  }

  getBotResponse(userMessage) {
    const responses = {
      weather:
        'Based on satellite data, expect clear skies tomorrow with mild temperature variations. 🌤️',
      planting:
        'Based on soil analysis, optimal planting window is from mid-September to early October. 🌱',
      price:
        'Wheat prices are trending upward. Consider selling in the next 2-3 weeks for best returns. 📈',
      rain:
        'Rain is predicted for tomorrow. Ensure drainage systems are ready. 💧',
      pest:
        'Low pest activity detected. Continue regular monitoring and maintain proper hygiene. 🐛',
      default:
        'I can help you with crop advice, market prices, weather forecast, and farm management. What would you like to know? 🤖'
    };

    const lowerMessage = userMessage.toLowerCase();

    for (const [key, response] of Object.entries(responses)) {
      if (lowerMessage.includes(key)) {
        return response;
      }
    }

    return responses.default;
  }

  handleWalletAdd() {
    alert('Redirecting to payment gateway...');
  }

  updateDateTime() {
    const now = new Date();
    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    const dateString = now.toLocaleDateString('en-US', options);
    const dateElement = document.getElementById('current-date');
    if (dateElement) {
      dateElement.textContent = dateString;
    }
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  new DashboardManager();
});
